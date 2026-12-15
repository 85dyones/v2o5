import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { CASE_16VC, CASE_MOTORS } from "@/conteudo/case";
import { GUIAS, pedacosDo, textoDo, type Guia } from "@/conteudo/guias";
import { ofertaDa, PLANOS_DE_CONTINUIDADE, VALORES_PUBLICOS } from "@/conteudo/ofertas";
import { metadataDa, PAGINAS, paginaDa, paginasDoSitemap } from "@/conteudo/paginas";
import { estaNoAr } from "@/lib/publicacao";
import { BRL, mensalEmTexto, precoEmTexto } from "@/conteudo/precos";
import { grafoDoGuia, ID_DO_FUNDADOR } from "@/lib/schema";
import { ler, RAIZ, semComentarios } from "./fonte";

/**
 * O molde dos guias (01/12/2026, brief de `docs/2026-10-28-guias-primeira-onda.md`):
 * título curto, descrição no tamanho do Google, resposta em duas frases, de
 * três a seis seções, de três a cinco perguntas iguais às do schema, números
 * iguais aos dos cases e preços só da tabela pública.
 */

type No = Record<string, unknown>;

/** Todo o texto que o leitor vê no guia, sem a marcação dos links. */
const textoDoGuia = (g: Guia) =>
  [
    g.titulo,
    g.descricao,
    g.h1,
    g.resposta,
    ...g.secoes.flatMap((s) => [
      s.titulo,
      ...s.paragrafos,
      ...(s.lista?.itens ?? []),
      ...(s.tabela ? [s.tabela.legenda, ...s.tabela.colunas, ...s.tabela.linhas.flat()] : []),
      ...(s.fechamento ?? []),
      s.fonte ?? "",
    ]),
    ...g.perguntas.flatMap((p) => [p.pergunta, p.resposta]),
    ...g.fontes.map((f) => f.titulo),
    g.saida.texto,
  ]
    .map(textoDo)
    .join("\n");

const frases = (texto: string) => texto.split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÂÊÔÃÕÇ0-9])/).filter(Boolean);

describe("guias", () => {
  it("cada guia é uma rota do mapa com page.tsx próprio, com os dados do guia", () => {
    for (const g of GUIAS) {
      expect(g.rota).toBe(`/guias/${g.slug}`);
      expect(paginaDa(g.rota)).toEqual({
        rota: g.rota,
        titulo: g.titulo,
        descricao: g.descricao,
        atualizadaEm: g.atualizadoEm,
        pronta: !g.rascunho,
        ...(g.publicadoEm ? { publicaEm: g.publicadoEm } : {}),
      });
      expect(existsSync(join(RAIZ, "src/app", g.rota, "page.tsx")), g.rota).toBe(true);
    }
  });

  it("rascunho leva noindex, fica fora do sitemap e não tem data de publicação", () => {
    const noSitemap = new Set(paginasDoSitemap(new Date()).map((u) => new URL(u.url).pathname));
    for (const g of GUIAS.filter((x) => x.rascunho)) {
      expect(noSitemap.has(g.rota), g.rota).toBe(false);
      expect(metadataDa(g.rota).robots, g.rota).toEqual({ index: false, follow: true });
      expect(g.publicadoEm, g.rota).toBeNull();
    }
  });

  // 15/12/2026: aprovado sem dia não entra no ar; com dia, entra sozinho.
  it("guia aprovado tem dia marcado, e a página dá 404 em produção até o dia chegar", () => {
    for (const g of GUIAS.filter((x) => !x.rascunho)) expect(g.publicadoEm, g.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    for (const g of GUIAS) {
      const pagina = semComentarios(ler(`src/app${g.rota}/page.tsx`));
      expect(pagina, g.slug).toMatch(/const agora = await horaDaPublicacao\(\);/);
      expect(pagina, g.slug).toMatch(/if \(!estaNoAr\(GUIA, agora\) && emProducao\(\)\) notFound\(\);/);
    }
  });

  it("título até 60 caracteres, descrição de 150 a 160 e resposta em duas frases", () => {
    for (const g of GUIAS) {
      expect(g.titulo.length, g.slug).toBeLessThanOrEqual(60);
      expect(g.descricao.length, g.slug).toBeGreaterThanOrEqual(150);
      expect(g.descricao.length, g.slug).toBeLessThanOrEqual(160);
      expect(frases(g.resposta), g.slug).toHaveLength(2);
    }
  });

  it("de três a seis seções e de três a cinco perguntas, com âncoras únicas", () => {
    for (const g of GUIAS) {
      expect(g.secoes.length, g.slug).toBeGreaterThanOrEqual(3);
      expect(g.secoes.length, g.slug).toBeLessThanOrEqual(6);
      expect(g.perguntas.length, g.slug).toBeGreaterThanOrEqual(3);
      expect(g.perguntas.length, g.slug).toBeLessThanOrEqual(5);
      const ids = g.secoes.map((s) => s.id);
      expect(new Set(ids).size, g.slug).toBe(ids.length);
      for (const id of ids) expect(id, g.slug).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it("as perguntas do schema são as da página, e o artigo é do fundador", () => {
    for (const g of GUIAS) {
      const grafo = grafoDoGuia(g)["@graph"] as No[];
      const faq = grafo.find((n) => n["@type"] === "FAQPage") as No;
      const perguntas = (faq.mainEntity as No[]).map((q) => ({ pergunta: q.name, resposta: (q.acceptedAnswer as No).text }));
      expect(perguntas, g.slug).toEqual(g.perguntas);
      const artigo = grafo.find((n) => n["@type"] === "Article") as No;
      expect(artigo.headline, g.slug).toBe(g.h1);
      expect(artigo.author, g.slug).toEqual({ "@id": ID_DO_FUNDADOR });
      const trilha = grafo.find((n) => n["@type"] === "BreadcrumbList") as No;
      expect((trilha.itemListElement as No[]).map((i) => i.name), g.slug).toEqual(["Início", "Guias", g.titulo]);
    }
  });

  it("sem travessão e sem a fórmula \"não é X, é Y\"", () => {
    for (const g of GUIAS) {
      const texto = textoDoGuia(g);
      expect(texto, g.slug).not.toMatch(/[—–]/);
      expect(texto, g.slug).not.toMatch(/não é [^.]*, é /i);
    }
  });

  it("todo preço é da tabela pública ou de um terceiro com a página de onde saiu", () => {
    for (const g of GUIAS) {
      const deFora = new Set(g.precosDeTerceiros.map((p) => p.valor));
      const aceitos = new Set([...VALORES_PUBLICOS.map(BRL), ...deFora]);
      const lidas = new Set(g.fontes.map((f) => f.url));
      for (const p of g.precosDeTerceiros) {
        expect(p.url, `${g.slug}: ${p.valor}`).toMatch(/^https:\/\//);
        expect(lidas.has(p.url), `${g.slug}: a fonte de ${p.valor} está nas fontes`).toBe(true);
        expect(VALORES_PUBLICOS.map(BRL), `${g.slug}: ${p.valor} é preço da V2O5`).not.toContain(p.valor);
      }
      const noTexto = textoDoGuia(g).match(/R\$ ?\d{1,3}(?:\.\d{3})*(?:,\d{2})?/g) ?? [];
      for (const v of noTexto) expect(aceitos.has(v), `${g.slug}: ${v}`).toBe(true);
      for (const v of deFora) expect(noTexto, `${g.slug}: ${v} citado`).toContain(v);
      // Título e descrição (que vão para o mapa de páginas) só falam de preço da V2O5.
      for (const curto of [g.titulo, g.descricao]) for (const v of deFora) expect(curto.includes(v), `${g.slug}: ${v}`).toBe(false);
    }
  });

  it("toda tabela tem cabeçalho e linhas do mesmo tamanho", () => {
    for (const g of GUIAS) {
      for (const s of g.secoes.filter((x) => x.tabela)) {
        const t = s.tabela!;
        expect(t.colunas.length, `${g.slug}#${s.id}`).toBeGreaterThanOrEqual(2);
        expect(t.linhas.length, `${g.slug}#${s.id}`).toBeGreaterThanOrEqual(2);
        for (const l of t.linhas) expect(l, `${g.slug}#${s.id}`).toHaveLength(t.colunas.length);
      }
    }
  });

  it("link interno aponta para uma página do mapa, e a saída é uma solução pronta", () => {
    const rotas = new Set(PAGINAS.map((p) => p.rota));
    for (const g of GUIAS) {
      const internos = [
        ...g.secoes
          .flatMap((s) => [...s.paragrafos, ...(s.lista?.itens ?? []), ...(s.tabela?.linhas.flat() ?? []), ...(s.fechamento ?? [])])
          .flatMap(pedacosDo)
          .flatMap((p) => ("href" in p ? [p.href] : [])),
        ...g.fontes.filter((f) => f.url.startsWith("/")).map((f) => f.url),
      ];
      for (const href of internos) expect(rotas.has(href.split("#")[0]), `${g.slug}: ${href}`).toBe(true);
      expect(paginaDa(g.saida.href).pronta, g.slug).toBe(true);
      for (const f of g.fontes.filter((x) => !x.url.startsWith("/"))) expect(f.url, g.slug).toMatch(/^https:\/\//);
    }
  });

  it("o parágrafo com link vira os pedaços certos", () => {
    expect(pedacosDo("Veja o [case](/cases/motors-store) e o [outro](/sobre).")).toEqual([
      { texto: "Veja o " },
      { texto: "case", href: "/cases/motors-store" },
      { texto: " e o " },
      { texto: "outro", href: "/sobre" },
      { texto: "." },
    ]);
    expect(textoDo("sem link")).toBe("sem link");
  });
});

describe("guia de chatbot para WhatsApp", () => {
  const g = GUIAS.find((x) => x.slug === "chatbot-para-whatsapp")!;
  const texto = textoDoGuia(g);

  it("os números do Ney são os do case da Motors", () => {
    const [clientes, primeiras, crm] = CASE_MOTORS.atendimento.numeros;
    expect(clientes.valor).toBe(125);
    expect(texto).toContain("atendeu 125 clientes");
    expect(primeiras.valor).toBe(93);
    expect(primeiras.texto).toContain("mediana de 38 segundos");
    expect(texto).toContain("93 de 100 primeiras mensagens, com mediana de 38 segundos");
    expect(crm.valor).toBe(37);
    expect(texto).toContain("37 contatos já qualificados");
    expect(CASE_MOTORS.atendimento.fonte).toMatch(/^Banco de dados da Motors Store, lido em 17\/11\/2026\./);
    expect(texto).toContain("Banco de dados da Motors Store, lido em 17/11/2026.");
  });

  it("os números da triagem são os do case da 16ª Vara Cível", () => {
    const [conversas, completos, direto] = CASE_16VC.numeros.itens;
    expect([conversas.valor, completos.valor, direto.valor]).toEqual([950, 345, 118]);
    expect(direto.texto).toContain("um de oito setores");
    expect(texto).toContain("950 conversas, 345 pedidos com os dados completos e 118 encaminhados direto a um de oito setores");
    expect(CASE_16VC.numeros.fonte).toMatch(/^Sistema de atendimento da serventia, lido em 14\/10\/2026\./);
    expect(texto).toContain("Sistema de atendimento da serventia, lido em 14/10/2026.");
  });

  // 15/12/2026: aprovado em 04/12 e com estreia junto do lote em 04/01/2027 ("pode estrear").
  it("está aprovado e entra no ar em 04/01/2027", () => {
    expect(g.rascunho).toBe(false);
    expect(g.publicadoEm).toBe("2027-01-04");
    expect(estaNoAr(g, new Date("2027-01-03T23:59:00-03:00"))).toBe(false);
    expect(estaNoAr(g, new Date("2027-01-04T00:00:00-03:00"))).toBe(true);
  });
});

describe("guia de quanto custa criar um site", () => {
  const g = GUIAS.find((x) => x.slug === "quanto-custa-criar-um-site")!;
  const texto = textoDoGuia(g);

  // 04/12/2026: o Dyones pediu um guia que explique o custo de um site sem a
  // tabela de pacotes da V2O5. Os preços dela ficam na página da saída.
  it("explica o custo sem os preços dos pacotes da V2O5, e a saída é a página dos pacotes", () => {
    for (const p of ofertaDa("sites").pacotes) expect(texto).not.toContain(precoEmTexto(p.preco));
    const cuidado = PLANOS_DE_CONTINUIDADE.find((p) => p.nome === "Cuidado Técnico")!;
    expect(texto).not.toContain(mensalEmTexto(cuidado.mensal));
    expect(g.saida.href).toBe(ofertaDa("sites").rota);
    for (const id of ["o-que-envolve", "complexidade", "qualidade-do-codigo", "seguranca", "custos-depois-do-ar"]) {
      expect(g.secoes.map((s) => s.id)).toContain(id);
    }
  });

  it("os números do site da Motors são os do case", () => {
    const itens = CASE_MOTORS.numeros.itens;
    expect(itens.find((i) => i.valor === 148)?.texto).toContain("sincronizado com o Revenda Mais");
    expect(itens.find((i) => i.valor === 26)?.texto).toContain("guias publicados");
    expect(texto).toContain("148 veículos sincronizados");
    expect(texto).toContain("26 guias publicados");
    expect(CASE_MOTORS.numeros.fonte).toMatch(/^Banco de dados da Motors Store, lido em 17\/11\/2026\./);
    expect(texto).toContain("Banco de dados da Motors Store, lido em 17/11/2026.");
  });

  // 15/12/2026: aprovado em 04/12 e com estreia junto do lote em 04/01/2027 ("pode estrear").
  it("está aprovado e entra no ar em 04/01/2027", () => {
    expect(g.rascunho).toBe(false);
    expect(g.publicadoEm).toBe("2027-01-04");
    expect(estaNoAr(g, new Date("2027-01-03T23:59:00-03:00"))).toBe(false);
    expect(estaNoAr(g, new Date("2027-01-04T00:00:00-03:00"))).toBe(true);
  });
});

describe("guia de como aparecer no Google Maps", () => {
  const g = GUIAS.find((x) => x.slug === "como-aparecer-no-google-maps")!;
  const texto = textoDoGuia(g);

  // 04/12/2026: tudo o que o Google faz ou exige vem da Central de Ajuda do
  // Perfil da Empresa; sem número medido de cliente, o exemplo é ilustrativo.
  it("explica os três critérios do Google, sem preço, e a saída é a Presença Digital Local", () => {
    for (const criterio of ["Relevância", "Distância", "Destaque"]) expect(texto).toContain(criterio);
    expect(texto).not.toMatch(/R\$/);
    expect(texto).toContain("exemplo ilustrativo");
    expect(g.saida.href).toBe(ofertaDa("presenca").rota);
    for (const f of g.fontes.filter((f) => f.url.includes("support.google.com"))) expect(f.url).toMatch(/hl=pt-BR$/);
  });

  // 15/12/2026: aprovado pelo Dyones ("Siga") para a estreia do lote em 04/01/2027.
  it("está aprovado e entra no ar em 04/01/2027", () => {
    expect(g.rascunho).toBe(false);
    expect(g.publicadoEm).toBe("2027-01-04");
    expect(paginaDa(g.rota).pronta).toBe(true);
  });
});

describe("guia de como pedir avaliação no Google", () => {
  const g = GUIAS.find((x) => x.slug === "como-pedir-avaliacao-no-google")!;
  const texto = textoDoGuia(g);

  // 15/12/2026: o que o Google permite e proíbe vem da Central de Ajuda e da
  // política de contribuições do Maps; sem número medido de cliente, os
  // exemplos são ilustrativos.
  it("ensina o link e o QR code, lista o que o Google proíbe, sem preço, e sai na Presença Digital Local", () => {
    expect(texto).toContain("QR code");
    for (const proibido of ["incentivo", "seletiva", "pressionar", "Conflito de interesse"]) expect(texto).toContain(proibido);
    expect(texto).not.toMatch(/R\$/);
    expect(texto).toContain("exemplo ilustrativo");
    expect(g.saida.href).toBe(ofertaDa("presenca").rota);
    for (const f of g.fontes.filter((f) => f.url.includes("support.google.com"))) expect(f.url).toMatch(/hl=pt-BR$/);
  });

  // 15/12/2026: aprovado pelo Dyones ("Siga") para a estreia do lote em 04/01/2027.
  it("está aprovado e entra no ar em 04/01/2027", () => {
    expect(g.rascunho).toBe(false);
    expect(g.publicadoEm).toBe("2027-01-04");
    expect(paginaDa(g.rota).pronta).toBe(true);
  });
});

describe("guia de tempo de resposta no WhatsApp", () => {
  const g = GUIAS.find((x) => x.slug === "tempo-de-resposta-no-whatsapp")!;
  const texto = textoDoGuia(g);

  // 15/12/2026: o exemplo real é o Ney, com os números do case; a conta do
  // custo de demorar é ilustrativa.
  it("os números do Ney são os do case da Motors, e a conta da loja é ilustrativa", () => {
    const [clientes, primeiras, crm] = CASE_MOTORS.atendimento.numeros;
    expect(clientes.valor).toBe(125);
    expect(texto).toContain("atendeu 125 clientes");
    expect(primeiras.valor).toBe(93);
    expect(texto).toContain("93 de 100 primeiras mensagens, com mediana de 38 segundos");
    expect(crm.valor).toBe(37);
    expect(texto).toContain("37 contatos já qualificados");
    expect(texto).toContain("Banco de dados da Motors Store, lido em 17/11/2026.");
    expect(texto).toContain("exemplo ilustrativo");
  });

  it("não tem preço, ensina a medir e sai no Atendimento com IA", () => {
    expect(texto).not.toMatch(/R\$/);
    expect(texto).toContain("Tempo mediano");
    expect(g.saida.href).toBe(ofertaDa("atendimento").rota);
  });

  // 15/12/2026: aprovado pelo Dyones ("Siga") para a estreia do lote em 04/01/2027.
  it("está aprovado e entra no ar em 04/01/2027", () => {
    expect(g.rascunho).toBe(false);
    expect(g.publicadoEm).toBe("2027-01-04");
    expect(paginaDa(g.rota).pronta).toBe(true);
  });
});

describe("guia de preciso de site se tenho Instagram", () => {
  const g = GUIAS.find((x) => x.slug === "preciso-de-site-se-tenho-instagram")!;
  const texto = textoDoGuia(g);

  // 15/12/2026: como no guia de custo, sem os preços dos pacotes da V2O5; o
  // único preço é o do domínio, do Registro.br.
  it("não traz os preços dos pacotes da V2O5, e a saída é Sites & Integrações", () => {
    for (const p of ofertaDa("sites").pacotes) expect(texto).not.toContain(precoEmTexto(p.preco));
    expect(g.precosDeTerceiros.map((p) => p.valor)).toEqual(["R$ 40"]);
    expect(g.saida.href).toBe(ofertaDa("sites").rota);
    expect(texto).toContain("exemplo ilustrativo");
  });

  it("os números do site da Motors são os do case", () => {
    const itens = CASE_MOTORS.numeros.itens;
    expect(itens.find((i) => i.valor === 148)?.texto).toContain("sincronizado com o Revenda Mais");
    expect(itens.find((i) => i.valor === 26)?.texto).toContain("guias publicados");
    expect(itens.find((i) => i.valor === 237)?.texto).toContain("131 pelos formulários do site");
    expect(itens.find((i) => i.valor === 113)?.texto).toContain("ligados ao veículo que motivou o contato");
    expect(texto).toContain("148 veículos sincronizados");
    expect(texto).toContain("26 guias publicados");
    expect(texto).toContain("131 leads, e 113 deles chegaram ligados ao veículo que motivou o contato");
    expect(texto).toContain("Banco de dados da Motors Store, lido em 17/11/2026.");
  });

  // 15/12/2026: aprovado pelo Dyones ("Siga") para a estreia do lote em 04/01/2027.
  it("está aprovado e entra no ar em 04/01/2027", () => {
    expect(g.rascunho).toBe(false);
    expect(g.publicadoEm).toBe("2027-01-04");
    expect(paginaDa(g.rota).pronta).toBe(true);
  });
});
