import { describe, expect, it } from "vitest";
import { BRL, dataBR, precoEmTexto } from "@/conteudo/precos";
import {
  continuidadeAPartirDe,
  CONTINUIDADE,
  mensalEmTexto,
  OFERTAS,
  ofertaDa,
  PLANOS_DE_CONTINUIDADE,
  planoDaFrente,
  precoDeEntrada,
} from "@/conteudo/ofertas";
import { ler } from "./fonte";

/**
 * O portfólio de 27/10/2026, com o foco de 25/11/2026 (Atendimento com IA no
 * lugar do Sprint, sem a Presença Assistida): `ofertas.ts` é a fonte, e
 * `memory/context/oferta.md` repete os números. Aqui os dois lados são
 * comparados e as regras ficam travadas: três soluções na ordem, preço de
 * entrada, continuidade opcional com limites, nenhum escopo ilimitado.
 */

const oferta = ler("memory/context/oferta.md");
/** A parte vigente de oferta.md: o histórico, no fim, guarda o cardápio antigo. */
const vigente = oferta.slice(0, oferta.indexOf("## Histórico"));

describe("formato do preço", () => {
  it("real com ponto de milhar, centavos só quando há, e 'a partir de' só quando pedido", () => {
    expect(BRL(349)).toBe("R$ 349");
    expect(BRL(11900)).toBe("R$ 11.900");
    expect(BRL(49.9)).toBe("R$ 49,90");
    expect(dataBR("2026-11-11")).toBe("11/11/2026");
    expect(precoEmTexto({ valor: 2400 })).toBe("R$ 2.400");
    expect(precoEmTexto({ valor: 7900, aPartirDe: true })).toBe("a partir de R$ 7.900");
    expect(mensalEmTexto(390)).toBe("R$ 390/mês");
  });
});

describe("as três soluções (27/10/2026; Branding saiu em 12/11/2026; Atendimento com IA no lugar do Sprint em 25/11/2026)", () => {
  it("são Presença, Sites e Atendimento com IA, nessa ordem; o Atendimento mora na página do agente", () => {
    expect(OFERTAS.map((o) => [o.nome, o.rota])).toEqual([
      ["Presença Digital Local", "/presenca-digital-local"],
      ["Sites & Integrações", "/criacao-de-sites"],
      ["Atendimento com IA", "/agente-de-ia-para-whatsapp"],
    ]);
    expect(JSON.stringify(OFERTAS)).not.toMatch(/Sprint|Assistida|12\.900/);
  });

  it("o preço de entrada é o da tabela do handoff", () => {
    expect(OFERTAS.map(precoDeEntrada)).toEqual([790, 1900, 3900]);
    expect(continuidadeAPartirDe()).toBe(349);
  });

  it("pacotes e preços batem com o handoff", () => {
    const tabela = Object.fromEntries(OFERTAS.map((o) => [o.id, o.pacotes.map((p) => [p.nome, p.preco.valor, !!p.preco.aPartirDe, p.mensal?.valor ?? null])]));
    expect(tabela).toEqual({
      presenca: [
        ["Presença Essencial", 790, false, 390],
        ["Presença Estruturada", 1490, false, 490],
      ],
      sites: [
        ["Landing Page", 1900, false, null],
        ["Site Personalizado", 3900, false, null],
        ["Site Conectado", 6900, true, null],
      ],
      atendimento: [
        ["Atendimento Essencial", 3900, true, null],
        ["Atendimento Integrado", 6900, true, null],
      ],
    });
    expect(OFERTAS.flatMap((o) => o.pacotes.filter((p) => p.principal).map((p) => p.nome))).toEqual(["Atendimento Integrado"]);
  });

  it("a Presença pede a avaliação no Google, e o Atendimento responde só com o aprovado e tem saída para uma pessoa (25/11/2026)", () => {
    expect(ofertaDa("presenca").pacotes[0].inclui.join(" ")).toMatch(/avaliação no Google/);
    const atendimento = ofertaDa("atendimento");
    expect(atendimento.regras.join(" ")).toMatch(/só com o que a empresa aprovou/);
    expect(atendimento.regras.join(" ")).toMatch(/chama uma pessoa/);
    expect(atendimento.fora.join(" ")).toMatch(/valor do provedor/);
    expect(atendimento.pacotes[1].inclui.join(" ")).toMatch(/só para quem consentiu/);
  });

  it("o Integrado tem o aviso e mais uma rodada de ajustes, e o backup diário do CRM é da continuidade (01/12/2026)", () => {
    const integrado = ofertaDa("atendimento").pacotes[1].inclui.join(" ");
    expect(integrado).toMatch(/Aviso para quem cuida do cliente/);
    expect(integrado).toMatch(/Mais uma rodada de ajustes, depois da integração/);
    expect(integrado).not.toMatch(/^Uma rodada de ajustes/m);
    expect(PLANOS_DE_CONTINUIDADE[1].inclui.join(" ")).toMatch(/Backup diário do banco de dados/);
  });

  it("cada pacote diz para quem é e o que inclui, e cada solução diz o que fica de fora", () => {
    for (const o of OFERTAS) {
      expect(o.resolve.length, o.nome).toBeGreaterThan(40);
      expect(o.recebe.length, o.nome).toBeGreaterThan(40);
      expect(o.fora.length, o.nome).toBeGreaterThanOrEqual(3);
      expect(o.regras.length, o.nome).toBeGreaterThanOrEqual(2);
      for (const p of o.pacotes) {
        expect(p.para.length, p.nome).toBeGreaterThan(30);
        expect(p.inclui.length, p.nome).toBeGreaterThanOrEqual(2);
        expect(p.inclui.join(" "), p.nome).not.toMatch(/ilimitad/i);
        if (p.mensal) expect(p.mensal.cobre.length, p.nome).toBeGreaterThan(30);
      }
    }
    // O handoff: publicação, gestão de mensagens e verba de anúncio nunca entram sem limite.
    expect(ofertaDa("presenca").fora.join(" ")).toMatch(/Publicações ilimitadas/);
    expect(ofertaDa("presenca").fora.join(" ")).toMatch(/Verba de anúncios/);
    expect(ofertaDa("presenca").pacotes[1].mensal?.cobre).toMatch(/quatro peças/);
    expect(ofertaDa("sites").regras.join(" ")).toMatch(/não substitui o CRM/);
  });

  it("revenda compra o Site Conectado: não há pacote automotivo, e a faixa interna fica em oferta.md (17/11/2026)", () => {
    expect(ofertaDa("sites").pacotes.map((p) => p.nome)).not.toContain("Site Automotivo Integrado");
    const conectado = ofertaDa("sites").pacotes.find((p) => p.nome === "Site Conectado")!;
    expect(precoEmTexto(conectado.preco)).toBe("a partir de R$ 6.900");
    expect(conectado.inclui.join(" ")).toMatch(/estoque/);
    expect(vigente).toContain("R$ 11.900 a R$ 16.900");
    expect(JSON.stringify(OFERTAS)).not.toMatch(/11\.900|16\.900|Automotivo/);
  });
});

describe("continuidade", () => {
  it("três planos opcionais, nas duas frentes do menu (a de conteúdo saiu em 25/11/2026)", () => {
    expect(PLANOS_DE_CONTINUIDADE.map((p) => [p.nome, p.mensal])).toEqual([
      ["Cuidado Técnico", 349],
      ["Integrações Monitoradas", 590],
      ["Evolução Contínua", 990],
    ]);
    expect(CONTINUIDADE.frentes.map((f) => f.id)).toEqual(["manutencao-tecnica", "monitoramento-e-otimizacao"]);
    expect(planoDaFrente("manutencao-tecnica").map((p) => p.nome)).toEqual(["Cuidado Técnico"]);
    expect(planoDaFrente("monitoramento-e-otimizacao").map((p) => p.nome)).toEqual(["Integrações Monitoradas", "Evolução Contínua"]);
    expect(CONTINUIDADE.texto).toMatch(/Nenhum plano é obrigatório/);
  });

  it("cada plano escreve horas e prazo de resposta, e os limites cobrem o que o handoff pede", () => {
    for (const p of PLANOS_DE_CONTINUIDADE) {
      expect(p.inclui.join(" "), p.nome).toMatch(/hora/);
    }
    expect(PLANOS_DE_CONTINUIDADE[0].inclui.join(" ")).toMatch(/2 dias úteis/);
    expect(PLANOS_DE_CONTINUIDADE[1].inclui.join(" ")).toMatch(/1 dia útil/);
    const limites = CONTINUIDADE.limites.map((l) => `${l.titulo}: ${l.texto}`).join(" ");
    for (const exigido of [/não acumulam/, /Correção é/, /orçada à parte/, /horário comercial/, /valor do provedor/, /teto mensal/, /acessos e os pagamentos/, /avisar antes/]) {
      expect(limites).toMatch(exigido);
    }
    expect(JSON.stringify(PLANOS_DE_CONTINUIDADE)).not.toMatch(/ilimitad/i);
  });
});

describe("oferta.md repete o código", () => {
  it("cada pacote e cada plano aparecem na parte vigente, com o mesmo preço", () => {
    for (const o of OFERTAS) {
      expect(vigente, o.nome).toContain(`## ${o.nome}`);
      for (const p of o.pacotes) {
        expect(vigente, p.nome).toMatch(new RegExp(`\\| ${p.nome} \\| ${precoEmTexto(p.preco).replace(/[$.]/g, "\\$&")} \\|`));
        if (p.mensal) expect(vigente, p.nome).toContain(`| ${mensalEmTexto(p.mensal.valor)} |`);
      }
    }
    for (const p of PLANOS_DE_CONTINUIDADE) expect(vigente, p.nome).toContain(`| ${p.nome} | ${mensalEmTexto(p.mensal)} |`);
    for (const o of OFERTAS) expect(vigente, o.nome).toContain(`| ${o.nome} | a partir de ${BRL(precoDeEntrada(o))} |`);
    expect(vigente).toContain(`| Continuidade | planos a partir de ${mensalEmTexto(continuidadeAPartirDe())} |`);
  });

  it("o cardápio de 15/10 ficou só no histórico", () => {
    expect(vigente).not.toMatch(/R\$ 8\.900|R\$ 14\.900|R\$ 1\.590|R\$ 2\.290/);
    expect(oferta.slice(oferta.indexOf("## Histórico"))).toContain("R$ 8.900");
  });
});
