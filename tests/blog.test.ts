import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { POSTS, postDa, type PostDoBlog } from "@/conteudo/blog";
import { pedacosDo, textoDo } from "@/conteudo/guias";
import { ofertaDa, VALORES_PUBLICOS } from "@/conteudo/ofertas";
import { metadataDa, PAGINAS, paginaDa, paginasDoSitemap } from "@/conteudo/paginas";
import { BRL } from "@/conteudo/precos";
import { contextoDaPagina } from "@/lib/medicao";
import { estaNoAr } from "@/lib/publicacao";
import { grafoDoPost, ID_DO_FUNDADOR } from "@/lib/schema";
import { REDIRECIONAMENTOS_DO_WORDPRESS } from "../next.config";
import { ler, RAIZ, semComentarios } from "./fonte";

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
      expect(paginaDa(p.rota)).toEqual({
        rota: p.rota,
        titulo: p.titulo,
        descricao: p.descricao,
        atualizadaEm: p.atualizadoEm,
        pronta: !p.rascunho,
        ...(p.publicadoEm ? { publicaEm: p.publicadoEm } : {}),
      });
      expect(existsSync(join(RAIZ, "src/app", p.rota, "page.tsx")), p.rota).toBe(true);
      expect(contextoDaPagina(p.rota), p.rota).toEqual({ page_type: "post" });
    }
  });

  it("rascunho leva noindex, fica fora do sitemap e não tem data de publicação", () => {
    const noSitemap = new Set(paginasDoSitemap(new Date()).map((u) => new URL(u.url).pathname));
    for (const p of POSTS.filter((x) => x.rascunho)) {
      expect(noSitemap.has(p.rota), p.rota).toBe(false);
      expect(metadataDa(p.rota).robots, p.rota).toEqual({ index: false, follow: true });
      expect(p.publicadoEm, p.rota).toBeNull();
    }
  });

  // 15/12/2026: `/blog` virou o índice; antes do primeiro post, leva a `/guias` só em produção e sem 301.
  it("/blog é o índice, que leva a /guias em produção até o primeiro post entrar no ar", () => {
    expect(REDIRECIONAMENTOS_DO_WORDPRESS.some((r) => r.source === "/blog")).toBe(false);
    const indice = semComentarios(ler("src/app/blog/page.tsx"));
    expect(indice).toMatch(/if \(emProducao\(\)\) redirect\("\/guias"\);/);
    expect(indice).not.toMatch(/permanentRedirect/);
    expect(contextoDaPagina("/blog")).toEqual({ page_type: "post" });
    // Nenhum redirecionamento pega o endereço de um post.
    for (const p of POSTS) expect(REDIRECIONAMENTOS_DO_WORDPRESS.some((r) => r.source === p.rota), p.rota).toBe(false);
  });

  it("post aprovado tem dia marcado, e a página dá 404 em produção até o dia chegar", () => {
    for (const p of POSTS.filter((x) => !x.rascunho)) expect(p.publicadoEm, p.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    for (const p of POSTS) {
      const pagina = semComentarios(ler(`src/app${p.rota}/page.tsx`));
      expect(pagina, p.slug).toMatch(/if \(!estaNoAr\(POST, agora\) && emProducao\(\)\) notFound\(\);/);
    }
  });

  // 15/12/2026: aprovado em 04/12, agendado para a segunda depois da estreia dos guias.
  it("o primeiro post entra no ar em 11/01/2027", () => {
    const p = postDa("pequeno-negocio-no-mapa-sem-perder-a-essencia");
    expect(p.rascunho).toBe(false);
    expect(p.publicadoEm).toBe("2027-01-11");
    expect(estaNoAr(p, new Date("2027-01-10T23:59:00-03:00"))).toBe(false);
    expect(estaNoAr(p, new Date("2027-01-11T00:00:00-03:00"))).toBe(true);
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

// 04/12/2026: o Dyones deu o tom do post. O foco continua sendo digitalizar,
// com posicionamento, o negócio no mapa e as ferramentas de hoje sem perder a
// essência. O post não traz tabela de preços.
describe("post do foco: no mapa, sem perder a essência", () => {
  const p = postDa("pequeno-negocio-no-mapa-sem-perder-a-essencia");
  const texto = textoDoPost(p);

  it("fala de posicionamento, de estar no mapa e das ferramentas sem perder a essência", () => {
    expect(p.secoes.map((s) => s.id)).toEqual(["o-que-torna-unico", "posicionamento", "no-mapa", "ferramentas-sem-perder-a-essencia", "como-comeca"]);
    expect(texto).toMatch(/posicionamento/i);
    expect(texto).toMatch(/inteligência artificial/);
  });

  it("cada solução aparece com o link da sua página, e o post não traz preço", () => {
    const hrefs = p.secoes.flatMap((s) => [...s.paragrafos, ...(s.fechamento ?? [])]).flatMap((t) => pedacosDo(t)).flatMap((x) => ("href" in x ? [x.href] : []));
    for (const id of ["presenca", "sites", "atendimento"] as const) expect(hrefs).toContain(ofertaDa(id).rota);
    expect(texto).not.toMatch(/R\$/);
  });
});
