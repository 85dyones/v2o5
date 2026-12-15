import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PaginaDeGuia from "@/components/guias/PaginaDeGuia";
import { guiaDa } from "@/conteudo/guias";
import { metadataDa } from "@/conteudo/paginas";
import { emProducao, horaDaPublicacao } from "@/lib/hora-da-publicacao";
import { estaNoAr } from "@/lib/publicacao";

const GUIA = guiaDa("preciso-de-site-se-tenho-instagram");

export async function generateMetadata(): Promise<Metadata> {
  return metadataDa(GUIA.rota, await horaDaPublicacao());
}

/**
 * Em produção, 404 até o guia estar no ar: aprovado pelo Dyones e com o dia
 * chegado (`publicacao.ts`). As prévias da Vercel mostram o rascunho.
 */
export default async function Pagina() {
  const agora = await horaDaPublicacao();
  if (!estaNoAr(GUIA, agora) && emProducao()) notFound();
  return <PaginaDeGuia guia={GUIA} agora={agora} />;
}
