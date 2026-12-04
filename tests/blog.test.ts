import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { POSTS, postDa, type PostDoBlog } from "@/conteudo/blog";
import { pedacosDo, textoDo } from "@/conteudo/guias";
import { ofertaDa, PLANOS_DE_CONTINUIDADE, VALORES_PUBLICOS } from "@/conteudo/ofertas";
import { metadataDa, PAGINAS, paginaDa } from "@/conteudo/paginas";
import { BRL, mensalEmTexto, precoEmTexto } from "@/conteudo/precos";
import { contextoDaPagina } from "@/lib/medicao";
import { grafoDoPost, ID_DO_FUNDADOR } from "@/lib/schema";
import { REDIRECIONAMENTOS_DO_WORDPRESS } from "../next.config";
import { RAIZ } from "./fonte";

/**
 * O molde dos posts (03/12/2026, pauta de guias e blog de 01/12): de 400 a
 * 700 palavras, título curto, descrição no tamanho do Google, autor e data,
 * uma saída só, preços só da tabela pública e links só para o mapa.
 */

type No = Record<string, unknown>;

/** O texto corrido do post, que é o que conta nas palavras. */
const corpoDo = (p: PostDoBlog) =>
  [
    p.abertura,
    ...p.secoes.flatMap((s) => [
      s.titulo,
      ...s.paragrafos,
      ...(s.lista?.itens ?? []),
      ...(s.tabela ? [...s.tabela.colunas, ...s.tabela.linhas.flat()] : []),
      ...(s.fechamento ?? []),
      s.fonte ?? "",
    ]),
  ]
    .map(textoDo)
    .join("\n");

/** Todo o texto que o leitor vê no post, sem a marcação dos links. */
const textoDoPost = (p: PostDoBlog) => [p.titulo, p.descricao, p.h1, corpoDo(p), ...p.fontes.map((f) => f.titulo), p.saida.texto].join("\n");

describe("blog", () => {
  it("cada post é uma rota do mapa com page.tsx próprio, com os dados do post", () => {
    for (const p of POSTS) {
      expect(p.rota).toBe(`/blog/${p.slug}`);
      expect(postDa(p.slug)).toBe(p);
      expect(paginaDa(p.rota)).toEqual({ rota: p.rota, titulo: p.titulo, descricao: p.descricao, atualizadaEm: p.atualizadoEm, pronta: !p.rascunho });
      expect(existsSync(join(RAIZ, "src/app", p.rota, "page.tsx")), p.rota).toBe(true);
      expect(contextoDaPagina(p.rota), p.rota).toEqual({ page_type: "post" });
    }
  });

  it("rascunho leva noindex, fica fora do sitemap e não tem data de publicação", () => {
    const noSitemap = new Set(sitemap().map((u) => new URL(u.url).pathname));
    for (const p of POSTS.filter((x) => x.rascunho)) {
      expect(noSitemap.has(p.rota), p.rota).toBe(false);
      expect(metadataDa(p.rota).robots, p.rota).toEqual({ index: false, follow: true });
      expect(p.publicadoEm, p.rota).toBeNull();
    }
  });

  it("enquanto todo post é rascunho, /blog segue redirecionando para /guias", () => {
    const redireciona = REDIRECIONAMENTOS_DO_WORDPRESS.some((r) => r.source === "/blog" && r.destination === "/guias");
    if (POSTS.every((p) => p.rascunho)) expect(redireciona).toBe(true);
    // Nenhum redirecionamento pega o endereço de um post.
    for (const p of POSTS) expect(REDIRECIONAMENTOS_DO_WORDPRESS.some((r) => r.source === p.rota), p.rota).toBe(false);
  });

  it("título até 60 caracteres, descrição de 150 a 160 e de 400 a 700 palavras", () => {
    for (const p of POSTS) {
      expect(p.titulo.length, p.slug).toBeLessThanOrEqual(60);
      expect(p.descricao.length, p.slug).toBeGreaterThanOrEqual(150);
      expect(p.descricao.length, p.slug).toBeLessThanOrEqual(160);
      const palavras = corpoDo(p).split(/\s+/).filter(Boolean).length;
      expect(palavras, p.slug).toBeGreaterThanOrEqual(400);
      expect(palavras, p.slug).toBeLessThanOrEqual(700);
      const ids = p.secoes.map((s) => s.id);
      expect(new Set(ids).size, p.slug).toBe(ids.length);
      for (const id of ids) expect(id, p.slug).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it("o schema é um post do blog assinado pelo fundador, com a trilha Início › post", () => {
    for (const p of POSTS) {
      const grafo = grafoDoPost(p)["@graph"] as No[];
      const artigo = grafo.find((n) => n["@type"] === "BlogPosting") as No;
      expect(artigo.headline, p.slug).toBe(p.h1);
      expect(artigo.author, p.slug).toEqual({ "@id": ID_DO_FUNDADOR });
      expect("datePublished" in artigo, p.slug).toBe(p.publicadoEm !== null);
      const trilha = grafo.find((n) => n["@type"] === "BreadcrumbList") as No;
      expect((trilha.itemListElement as No[]).map((i) => i.name), p.slug).toEqual(["Início", p.titulo]);
      expect(grafo.some((n) => n["@type"] === "FAQPage"), p.slug).toBe(false);
    }
  });

  it("sem travessão e sem a fórmula \"não é X, é Y\"", () => {
    for (const p of POSTS) {
      const texto = textoDoPost(p);
      expect(texto, p.slug).not.toMatch(/[—–]/);
      expect(texto, p.slug).not.toMatch(/não é [^.]*, é /i);
    }
  });

  it("todo preço é da tabela pública", () => {
    const aceitos = new Set(VALORES_PUBLICOS.map(BRL));
    for (const p of POSTS) {
      for (const v of textoDoPost(p).match(/R\$ ?\d{1,3}(?:\.\d{3})*(?:,\d{2})?/g) ?? []) expect(aceitos.has(v), `${p.slug}: ${v}`).toBe(true);
    }
  });

  it("link interno aponta para uma página do mapa, e a saída é um guia, um case ou /precos já no ar", () => {
    const rotas = new Set(PAGINAS.map((p) => p.rota));
    for (const p of POSTS) {
      const internos = [
        p.abertura,
        ...p.secoes.flatMap((s) => [...s.paragrafos, ...(s.lista?.itens ?? []), ...(s.tabela?.linhas.flat() ?? []), ...(s.fechamento ?? [])]),
      ]
        .flatMap(pedacosDo)
        .flatMap((x) => ("href" in x ? [x.href] : []));
      for (const href of [...internos, ...p.fontes.filter((f) => f.url.startsWith("/")).map((f) => f.url)]) {
        expect(rotas.has(href.split("#")[0]), `${p.slug}: ${href}`).toBe(true);
      }
      expect(p.saida.href, p.slug).toMatch(/^\/(guias\/|cases\/|precos$)/);
      expect(paginaDa(p.saida.href).pronta, p.slug).toBe(true);
      for (const f of p.fontes.filter((x) => !x.url.startsWith("/"))) expect(f.url, p.slug).toMatch(/^https:\/\//);
    }
  });
});

describe("post da mudança de foco", () => {
  const p = postDa("v2o5-agora-digitaliza-pequenos-negocios");
  const texto = textoDoPost(p);

  it("os preços de entrada e o Cuidado Técnico saem da tabela de ofertas", () => {
    const [presenca] = ofertaDa("presenca").pacotes;
    const [landing] = ofertaDa("sites").pacotes;
    const [atendimento] = ofertaDa("atendimento").pacotes;
    const cuidado = PLANOS_DE_CONTINUIDADE.find((x) => x.nome === "Cuidado Técnico")!;
    expect(texto).toContain(`${presenca.nome} sai ${precoEmTexto(presenca.preco)}`);
    expect(texto).toContain(`${landing.nome}, ${precoEmTexto(landing.preco)}`);
    expect(texto).toContain(`${atendimento.nome}, ${precoEmTexto(atendimento.preco)}`);
    expect(texto).toContain(mensalEmTexto(cuidado.mensal));
  });

  it("as três soluções aparecem na ordem do caminho do cliente, cada uma com o link da sua página", () => {
    const itens = p.secoes.find((s) => s.id === "tres-solucoes")!.lista!.itens.map((i) => pedacosDo(i).find((x) => "href" in x));
    expect(itens.map((x) => x && "href" in x && x.href)).toEqual((["presenca", "sites", "atendimento"] as const).map((id) => ofertaDa(id).rota));
  });

  it("os aposentados não voltam como oferta", () => {
    expect(texto).not.toMatch(/Sprint Avançado/);
    expect(texto).toMatch(/Saíram da vitrine o Sprint de Eficiência, a Presença Assistida e a gestão de anúncios/);
  });
});
