import type { MetadataRoute } from "next";
import { paginasDoSitemap } from "@/conteudo/paginas";
import { horaDaPublicacao } from "@/lib/hora-da-publicacao";

/**
 * O sitemap, montado por `paginasDoSitemap`. A hora vem do cache de uma hora
 * (`hora-da-publicacao.ts`): o guia agendado entra no sitemap no dia, sem
 * deploy (15/12/2026).
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return paginasDoSitemap(await horaDaPublicacao());
}
