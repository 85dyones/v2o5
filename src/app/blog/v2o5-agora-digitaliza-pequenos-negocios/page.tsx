import { notFound } from "next/navigation";
import PaginaDePost from "@/components/blog/PaginaDePost";
import { postDa } from "@/conteudo/blog";
import { metadataDa } from "@/conteudo/paginas";

const POST = postDa("v2o5-agora-digitaliza-pequenos-negocios");

export const metadata = metadataDa(POST.rota);

/** Rascunho só aparece nas prévias da Vercel; em produção, 404 até o Dyones aprovar. */
export default function Pagina() {
  if (POST.rascunho && process.env.VERCEL_ENV === "production") notFound();
  return <PaginaDePost post={POST} />;
}
