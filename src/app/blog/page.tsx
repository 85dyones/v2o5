import type { Metadata } from "next";
import { redirect } from "next/navigation";
import PaginaProvisoria from "@/components/PaginaProvisoria";
import IndiceDeTextos from "@/components/indice/IndiceDeTextos";
import { POSTS } from "@/conteudo/blog";
import { metadataDa } from "@/conteudo/paginas";
import { emProducao, horaDaPublicacao } from "@/lib/hora-da-publicacao";
import { listaveis } from "@/lib/publicacao";

const ROTA = "/blog";

export async function generateMetadata(): Promise<Metadata> {
  return metadataDa(ROTA, await horaDaPublicacao());
}

/**
 * O índice dos posts no ar (15/12/2026). Antes do primeiro, em produção, o
 * endereço antigo do blog do WordPress segue levando a `/guias`, agora com
 * redirecionamento temporário, porque o índice volta no dia do primeiro post.
 */
export default async function Pagina() {
  const agora = await horaDaPublicacao();
  const posts = listaveis(POSTS, agora, emProducao());
  if (posts.length === 0) {
    if (emProducao()) redirect("/guias");
    return <PaginaProvisoria rota={ROTA} />;
  }
  return <IndiceDeTextos rota={ROTA} itens={posts} agora={agora} />;
}
