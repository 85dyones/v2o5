import LinkOuAncora from "@/components/LinkOuAncora";
import { pedacosDo, type SecaoDoGuia } from "@/conteudo/guias";

/** Um parágrafo de guia ou de post, com os links internos `[texto](/rota)` virando links. */
export function Paragrafo({ texto }: { texto: string }) {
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
 * O corpo de uma seção (guias e blog): os parágrafos, a lista, a tabela, os
 * parágrafos que fecham a seção e a fonte, nessa ordem. A tabela rola de lado
 * no celular, sem quebrar a coluna de leitura.
 */
export default function CorpoDaSecao({ secao }: { secao: SecaoDoGuia }) {
  const { paragrafos, lista, tabela, fechamento, fonte } = secao;
  const Lista = lista?.numerada ? "ol" : "ul";
  return (
    <div className="mt-6 grid gap-5">
      {paragrafos.map((p) => (
        <p key={p} className="texto-guia">
          <Paragrafo texto={p} />
        </p>
      ))}
      {lista ? (
        <Lista className={`texto-guia grid gap-3 pl-6 ${lista.numerada ? "list-decimal" : "list-disc"}`}>
          {lista.itens.map((item) => (
            <li key={item}>
              <Paragrafo texto={item} />
            </li>
          ))}
        </Lista>
      ) : null}
      {tabela ? (
        <div className="-mx-1 overflow-x-auto px-1">
          <table className="w-full min-w-[32rem] border-collapse text-left text-[0.9375rem] leading-snug">
            <caption className="sr-only">{tabela.legenda}</caption>
            <thead>
              <tr className="border-b-2 border-texto">
                {tabela.colunas.map((c) => (
                  <th key={c} scope="col" className="py-3 pr-4 align-bottom font-semibold">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tabela.linhas.map((linha) => (
                <tr key={linha.join("|")} className="border-b border-linha">
                  {linha.map((celula, i) =>
                    i === 0 ? (
                      <th key={i} scope="row" className="py-3 pr-4 align-top font-semibold">
                        <Paragrafo texto={celula} />
                      </th>
                    ) : (
                      <td key={i} className="py-3 pr-4 align-top text-texto-secundario">
                        <Paragrafo texto={celula} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      {fechamento?.map((p) => (
        <p key={p} className="texto-guia">
          <Paragrafo texto={p} />
        </p>
      ))}
      {fonte ? <p className="text-sm text-texto-secundario">Fonte: {fonte}</p> : null}
    </div>
  );
}
