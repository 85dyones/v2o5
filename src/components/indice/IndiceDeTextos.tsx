import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Entradas from "@/components/layout/Entradas";
import Rodape from "@/components/layout/Rodape";
import Topo from "@/components/layout/Topo";
import { Parada, Trecho } from "@/components/rota/Rota";
import { paginaDa } from "@/conteudo/paginas";
import { dataBR } from "@/conteudo/precos";
import { estaAgendado, type Publicavel } from "@/lib/publicacao";
import { grafoDaInterna } from "@/lib/schema";

export interface ItemDoIndice extends Publicavel {
  rota: string;
  titulo: string;
  descricao: string;
}

/**
 * O índice de `/guias` e de `/blog` (15/12/2026): o H1 e o resumo da página,
 * como na página provisória, e a lista dos textos no ar, o mais novo primeiro,
 * cada um com o título, a descrição e a data. Nas prévias da Vercel entram
 * também os agendados, marcados com o dia em que entram no ar.
 */
export default function IndiceDeTextos({ rota, itens, agora }: { rota: string; itens: ItemDoIndice[]; agora: Date }) {
  const { titulo, descricao } = paginaDa(rota);
  const ordenados = [...itens].sort((a, b) => (b.publicadoEm ?? "").localeCompare(a.publicadoEm ?? ""));
  return (
    <>
      <Topo />
      <main id="conteudo">
        {/* Na dobra: sem `adiada`, porque o H1 é o LCP. */}
        <Trecho aria-labelledby="titulo-indice" adiada={false} className="!border-b-2 !border-texto" miolo="!py-0">
          <div className="grid grid-cols-12">
            <div className="col-span-12 pb-10 pt-12 md:pb-16 md:pt-20 lg:col-span-8 lg:pr-12">
              <div className="relative">
                <Parada />
                <h1 id="titulo-indice" className="titulo-hero max-w-[16ch]">
                  {titulo}
                </h1>
              </div>
              <p className="texto-guia mt-7 max-w-[38rem]">{descricao}</p>
            </div>
          </div>
        </Trecho>

        <Trecho aria-label={`Lista de ${titulo.toLowerCase()}`}>
          <div className="relative grid grid-cols-12 gap-x-6">
            <Parada />
            <ul className="col-span-12 max-w-[42rem] border-t-2 border-texto lg:col-span-8">
              {ordenados.map((item) => (
                <li key={item.rota} className="border-b border-linha py-8">
                  <h2 className="titulo-cartao">
                    <Link href={item.rota} className="link-sublinhado">
                      {item.titulo}
                    </Link>
                  </h2>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-texto-secundario">{item.descricao}</p>
                  {item.publicadoEm ? (
                    <p className="mt-3 text-sm text-texto-secundario">
                      {estaAgendado(item, agora) ? "Entra no ar em" : "Publicado em"} {dataBR(item.publicadoEm)}.
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </Trecho>
      </main>
      <Rodape />
      <JsonLd grafo={grafoDaInterna(rota)} />
      <Entradas />
    </>
  );
}
