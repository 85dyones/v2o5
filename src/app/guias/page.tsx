import type { Metadata } from "next";
import PaginaProvisoria from "@/components/PaginaProvisoria";
import IndiceDeTextos from "@/components/indice/IndiceDeTextos";
import { GUIAS } from "@/conteudo/guias";
import { metadataDa } from "@/conteudo/paginas";
import { emProducao, horaDaPublicacao } from "@/lib/hora-da-publicacao";
import { listaveis } from "@/lib/publicacao";

const ROTA = "/guias";

export async function generateMetadata(): Promise<Metadata> {
  return metadataDa(ROTA, await horaDaPublicacao());
}

/** O índice dos guias no ar; antes do primeiro, a página provisória com `noindex` (15/12/2026). */
export default async function Pagina() {
  const agora = await horaDaPublicacao();
  const guias = listaveis(GUIAS, agora, emProducao());
  if (guias.length === 0) return <PaginaProvisoria rota={ROTA} />;
  return <IndiceDeTextos rota={ROTA} itens={guias} agora={agora} />;
}
