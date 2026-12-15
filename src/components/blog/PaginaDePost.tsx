import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import LinkOuAncora from "@/components/LinkOuAncora";
import CorpoDaSecao, { Paragrafo } from "@/components/guias/CorpoDaSecao";
import Fechamento from "@/components/home/Fechamento";
import Entradas from "@/components/layout/Entradas";
import Rodape from "@/components/layout/Rodape";
import Topo from "@/components/layout/Topo";
import { Parada, Trecho } from "@/components/rota/Rota";
import type { PostDoBlog } from "@/conteudo/blog";
import { dataBR } from "@/conteudo/precos";
import { estaAgendado } from "@/lib/publicacao";
import { grafoDoPost } from "@/lib/schema";

/**
 * O molde dos posts do blog (03/12/2026): o mesmo topo dos guias, com o H1 e
 * a abertura e, ao lado, o autor e a data; as seções numa coluna de leitura;
 * as fontes, quando há; e o fecho escuro, com a saída do post como segunda
 * opção. Sem índice e sem perguntas frequentes. Os textos vêm de `conteudo/blog.ts`.
 */
export default function PaginaDePost({ post, agora }: { post: PostDoBlog; agora: Date }) {
  // Agendado só aparece nas prévias: em produção a página dá 404 até o dia.
  const agendado = estaAgendado(post, agora);
  return (
    <>
      <Topo />
      <main id="conteudo">
        {/* Na dobra: sem `adiada`, porque o H1 é o LCP. */}
        <Trecho aria-labelledby="titulo-post" adiada={false} className="!border-b-2 !border-texto" miolo="!py-0">
          <div className="grid grid-cols-12">
            <div className="col-span-12 pb-10 pt-12 md:pb-16 md:pt-20 lg:col-span-8 lg:pr-12">
              <p className="rotulo mb-5 text-texto-secundario">{post.rascunho ? "Blog, em rascunho" : agendado ? "Blog, agendado" : "Blog"}</p>
              <div className="relative">
                <Parada />
                <h1 id="titulo-post" className="titulo-hero max-w-[20ch]">
                  {post.h1}
                </h1>
              </div>
              <p className="texto-guia mt-7 max-w-[38rem]">
                <Paragrafo texto={post.abertura} />
              </p>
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
                {post.publicadoEm
                  ? `${agendado ? "Entra no ar em" : "Publicado em"} ${dataBR(post.publicadoEm)}.`
                  : `Rascunho de ${dataBR(post.atualizadoEm)}.`}
              </p>
            </div>
          </div>
        </Trecho>

        {post.secoes.map((s) => (
          <Trecho key={s.id} aria-labelledby={s.id}>
            <div className="relative grid grid-cols-12 gap-x-6">
              <Parada />
              <div className="col-span-12 max-w-[42rem] lg:col-span-8">
                <h2 id={s.id} className="titulo-secao">
                  {s.titulo}
                </h2>
                <CorpoDaSecao secao={s} />
              </div>
            </div>
          </Trecho>
        ))}

        {post.fontes.length > 0 ? (
          <Trecho aria-labelledby="titulo-fontes">
            <div className="relative grid grid-cols-12 gap-x-6">
              <Parada />
              <div className="col-span-12 max-w-[42rem] lg:col-span-8">
                <h2 id="titulo-fontes" className="rotulo text-texto">
                  Fontes
                </h2>
                <ul className="mt-4 grid gap-3">
                  {post.fontes.map((f) => (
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
        ) : null}

        <Fechamento secundario={post.saida} />
      </main>
      <Rodape />
      <JsonLd grafo={grafoDoPost(post)} />
      <Entradas />
    </>
  );
}
