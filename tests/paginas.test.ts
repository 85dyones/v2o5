import { describe, expect, it } from "vitest";
import { metadataDa, PAGINAS, paginaDa, paginaNoAr, paginasDoSitemap } from "@/conteudo/paginas";
import { LINHAS, NAVEGACAO } from "@/conteudo/home";
import { arquivos, ler, semComentarios } from "./fonte";

/**
 * Seção 4.4 do plano: título e descrição únicos por página, canonical por
 * página (nunca no layout), página em construção fora do índice.
 */

const rotaDoArquivo = (arquivo: string) =>
  "/" + arquivo.replace(/^src\/app\/?/, "").replace(/\/?page\.tsx$/, "");

describe("mapa de páginas", () => {
  it("rotas, títulos e descrições únicos", () => {
    for (const campo of ["rota", "titulo", "descricao"] as const) {
      const valores = PAGINAS.map((p) => p[campo]);
      expect(new Set(valores).size, campo).toBe(valores.length);
    }
  });

  it("descrição entre 40 e 160 caracteres", () => {
    for (const p of PAGINAS) {
      expect(p.descricao.length, p.rota).toBeGreaterThanOrEqual(40);
      expect(p.descricao.length, p.rota).toBeLessThanOrEqual(160);
    }
  });

  it("cada page.tsx é uma rota do mapa e usa a metadata dele", () => {
    const paginas = arquivos("src/app", /^page\.tsx$/);
    const rotas = new Set(PAGINAS.map((p) => p.rota));
    for (const arquivo of paginas) {
      const rota = rotaDoArquivo(arquivo);
      expect(rotas.has(rota), `${arquivo} fora do mapa`).toBe(true);
      expect(semComentarios(ler(arquivo)), arquivo).toMatch(/metadataDa\(/);
    }
    expect(paginas.length).toBe(PAGINAS.length);
  });

  it("canonical igual à rota, e nunca no layout raiz", () => {
    for (const p of PAGINAS) expect(metadataDa(p.rota).alternates?.canonical).toBe(p.rota);
    expect(semComentarios(ler("src/app/layout.tsx"))).not.toMatch(/canonical/);
  });

  it("página em construção ou com dia ainda por vir leva noindex e fica fora do sitemap", () => {
    const agora = new Date();
    const noSitemap = new Set(paginasDoSitemap(agora).map((u) => new URL(u.url).pathname));
    for (const p of PAGINAS) {
      expect(noSitemap.has(p.rota), p.rota).toBe(paginaNoAr(p, agora));
      expect(metadataDa(p.rota, agora).robots, p.rota).toEqual(paginaNoAr(p, agora) ? undefined : { index: false, follow: true });
    }
  });

  // 15/12/2026: guia aprovado entra no ar sozinho à meia-noite de Brasília do dia marcado.
  it("página agendada entra no sitemap e perde o noindex à meia-noite de Brasília do dia", () => {
    const agendadas = PAGINAS.filter((p) => p.pronta && p.publicaEm);
    expect(agendadas.length).toBeGreaterThan(0);
    for (const p of agendadas) {
      const vespera = new Date(`${p.publicaEm}T00:00:00-03:00`);
      vespera.setMinutes(vespera.getMinutes() - 1);
      const meiaNoite = new Date(`${p.publicaEm}T00:00:00-03:00`);
      expect(paginaNoAr(p, vespera), p.rota).toBe(false);
      expect(paginaNoAr(p, meiaNoite), p.rota).toBe(true);
      expect(metadataDa(p.rota, vespera).robots, p.rota).toEqual({ index: false, follow: true });
      expect(metadataDa(p.rota, meiaNoite).robots, p.rota).toBeUndefined();
      expect(paginasDoSitemap(vespera).some((u) => new URL(u.url).pathname === p.rota), p.rota).toBe(false);
      expect(paginasDoSitemap(meiaNoite).some((u) => new URL(u.url).pathname === p.rota), p.rota).toBe(true);
    }
  });

  it("os índices /guias e /blog entram no ar com o primeiro texto", () => {
    const primeiro = (rotas: string) =>
      PAGINAS.filter((p) => p.rota.startsWith(rotas) && p.pronta && p.publicaEm)
        .map((p) => p.publicaEm as string)
        .sort()[0];
    expect(paginaDa("/guias").publicaEm).toBe(primeiro("/guias/"));
    expect(paginaDa("/blog").publicaEm).toBe(primeiro("/blog/"));
  });

  it("o sitemap da rota lê a hora do cache, e as páginas com dia usam generateMetadata com essa hora", () => {
    expect(semComentarios(ler("src/app/sitemap.ts"))).toMatch(/paginasDoSitemap\(await horaDaPublicacao\(\)\)/);
    for (const p of PAGINAS.filter((x) => x.publicaEm || x.rota === "/guias" || x.rota === "/blog")) {
      const pagina = semComentarios(ler(`src/app${p.rota}/page.tsx`));
      expect(pagina, p.rota).toMatch(/generateMetadata/);
      expect(pagina, p.rota).toMatch(/metadataDa\([^)]*, await horaDaPublicacao\(\)\)/);
      expect(pagina, p.rota).not.toMatch(/new Date\(\)/);
    }
  });

  it("os links do topo e das linhas apontam para páginas do mapa", () => {
    const rotas = new Set(PAGINAS.map((p) => p.rota));
    for (const { href } of [...NAVEGACAO, ...LINHAS]) {
      const caminho = href.split("#")[0] || "/";
      expect(rotas.has(caminho), href).toBe(true);
    }
  });
});
