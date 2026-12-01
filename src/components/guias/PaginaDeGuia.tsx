import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import LinkOuAncora from "@/components/LinkOuAncora";
import Fechamento from "@/components/home/Fechamento";
import Entradas from "@/components/layout/Entradas";
import Rodape from "@/components/layout/Rodape";
import Topo from "@/components/layout/Topo";
import { Parada, Trecho } from "@/components/rota/Rota";
import { pedacosDo, type Guia } from "@/conteudo/guias";
import { dataBR } from "@/conteudo/precos";
import { grafoDoGuia } from "@/lib/schema";

/** Um parágrafo do guia, com os links internos `[texto](/rota)` virando links. */
function Paragrafo({ texto }: { texto: string }) {
  return (
    <>
      {pedacosDo(texto).map((p, i) =>
        "href" in p ? (
          <LinkOuAncora key={i} href={p.href} className="link-sublinhado text-texto">
            {p.texto}
          </LinkOuAncora>
        ) : (
          <span key={i}>{p.texto}</span>
        ),
      )}
    </>
  );
}

/**
 * O molde dos guias (01/12/2026): o H1 com a resposta direta logo abaixo e,
 * ao lado, o autor, a data e o índice; as seções numa coluna de leitura, cada
 * uma com a fonte do número ou da regra; as perguntas (as mesmas do schema),
 * as fontes e o fecho escuro, com a solução do assunto como segunda saída.
 * Os textos vêm de `conteudo/guias.ts`.
 */
export default function PaginaDeGuia({ guia }: { guia: Guia }) {
  return (
    <>
      <Topo />
      <main id="conteudo">
        {/* Na dobra: sem `adiada`, porque o H1 é o LCP. */}
        <Trecho aria-labelledby="titulo-guia" adiada={false} className="!border-b-2 !border-texto" miolo="!py-0">
          <div className="grid grid-cols-12">
            <div className="col-span-12 pb-10 pt-12 md:pb-16 md:pt-20 lg:col-span-8 lg:pr-12">
              <p className="rotulo mb-5 text-texto-secundario">{guia.rascunho ? "Guia em rascunho" : "Guia"}</p>
              <div className="relative">
                <Parada />
                <h1 id="titulo-guia" className="titulo-hero max-w-[20ch]">
                  {guia.h1}
                </h1>
              </div>
              <p className="texto-guia mt-7 max-w-[38rem]">{guia.resposta}</p>
            </div>
            <div className="col-span-12 border-t border-linha pb-12 pt-8 md:pb-16 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-20">
              <p className="text-[0.9375rem] leading-relaxed text-texto-secundario">
                Por{" "}
                <Link href="/sobre" className="link-sublinhado text-texto">
                  Dyones Oliveira
                </Link>
                , fundador da V2O5.
              </p>
              <p className="mt-2 text-sm text-texto-secundario">
                {guia.publicadoEm ? `Publicado em ${dataBR(guia.publicadoEm)}. ` : ""}Atualizado em {dataBR(guia.atualizadoEm)}.
              </p>
              <nav aria-labelledby="titulo-indice" className="mt-8">
                <p id="titulo-indice" className="rotulo text-texto-secundario">
                  Neste guia
                </p>
                <ol className="mt-3 grid gap-2">
                  {guia.secoes.map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="link-sublinhado text-[0.9375rem]">
                        {s.titulo}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </div>
        </Trecho>

        {guia.secoes.map((s) => (
          <Trecho key={s.id} aria-labelledby={s.id}>
            <div className="relative grid grid-cols-12 gap-x-6">
              <Parada />
              <div className="col-span-12 max-w-[42rem] lg:col-span-8">
                <h2 id={s.id} className="titulo-secao">
                  {s.titulo}
                </h2>
                <div className="mt-6 grid gap-5">
                  {s.paragrafos.map((p) => (
                    <p key={p} className="texto-guia">
                      <Paragrafo texto={p} />
                    </p>
                  ))}
                  {s.lista ? (
                    s.lista.numerada ? (
                      <ol className="texto-guia grid list-decimal gap-3 pl-6">
                        {s.lista.itens.map((item) => (
                          <li key={item}>
                            <Paragrafo texto={item} />
                          </li>
                        ))}
                      </ol>
                    ) : (
                      <ul className="texto-guia grid list-disc gap-3 pl-6">
                        {s.lista.itens.map((item) => (
                          <li key={item}>
                            <Paragrafo texto={item} />
                          </li>
                        ))}
                      </ul>
                    )
                  ) : null}
                  {s.fonte ? <p className="text-sm text-texto-secundario">Fonte: {s.fonte}</p> : null}
                </div>
              </div>
            </div>
          </Trecho>
        ))}

        <Trecho aria-labelledby="titulo-perguntas">
          <div className="relative grid grid-cols-12 gap-x-6">
            <Parada />
            <div className="col-span-12 max-w-[42rem] lg:col-span-8">
              <h2 id="titulo-perguntas" className="titulo-secao">
                Perguntas frequentes
              </h2>
              <dl className="mt-8 border-t-2 border-texto">
                {guia.perguntas.map((p) => (
                  <div key={p.pergunta} className="border-b border-linha py-6">
                    <dt className="titulo-cartao">{p.pergunta}</dt>
                    <dd className="mt-3 text-[0.9375rem] leading-relaxed text-texto-secundario">{p.resposta}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Trecho>

        <Trecho aria-labelledby="titulo-fontes">
          <div className="relative grid grid-cols-12 gap-x-6">
            <Parada />
            <div className="col-span-12 max-w-[42rem] lg:col-span-8">
              <h2 id="titulo-fontes" className="rotulo text-texto">
                Fontes
              </h2>
              <ul className="mt-4 grid gap-3">
                {guia.fontes.map((f) => (
                  <li key={f.url} className="text-[0.9375rem] leading-relaxed">
                    {f.url.startsWith("/") ? (
                      <LinkOuAncora href={f.url} className="link-sublinhado">
                        {f.titulo}
                      </LinkOuAncora>
                    ) : (
                      <a href={f.url} className="link-sublinhado" rel="noopener noreferrer">
                        {f.titulo}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Trecho>

        <Fechamento secundario={guia.saida} />
      </main>
      <Rodape />
      <JsonLd grafo={grafoDoGuia(guia)} />
      <Entradas />
    </>
  );
}
