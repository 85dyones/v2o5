import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PaginaDePost from "@/components/blog/PaginaDePost";
import { postDa } from "@/conteudo/blog";
import { metadataDa } from "@/conteudo/paginas";
import { emProducao, horaDaPublicacao } from "@/lib/hora-da-publicacao";
import { estaNoAr } from "@/lib/publicacao";

const POST = postDa("pequeno-negocio-no-mapa-sem-perder-a-essencia");

export async function generateMetadata(): Promise<Metadata> {
  return metadataDa(POST.rota, await horaDaPublicacao());
}

/**
 * Em produção, 404 até o post estar no ar: aprovado pelo Dyones e com o dia
 * chegado (`publicacao.ts`). As prévias da Vercel mostram o rascunho.
 */
export default async function Pagina() {
  const agora = await horaDaPublicacao();
  if (!estaNoAr(POST, agora) && emProducao()) notFound();
  return <PaginaDePost post={POST} agora={agora} />;
}
