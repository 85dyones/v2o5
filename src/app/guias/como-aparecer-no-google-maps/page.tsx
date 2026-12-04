import { notFound } from "next/navigation";
import PaginaDeGuia from "@/components/guias/PaginaDeGuia";
import { guiaDa } from "@/conteudo/guias";
import { metadataDa } from "@/conteudo/paginas";

const GUIA = guiaDa("como-aparecer-no-google-maps");

export const metadata = metadataDa(GUIA.rota);

/** Rascunho só aparece nas prévias da Vercel; em produção, 404 até o Dyones aprovar. */
export default function Pagina() {
  if (GUIA.rascunho && process.env.VERCEL_ENV === "production") notFound();
  return <PaginaDeGuia guia={GUIA} />;
}
