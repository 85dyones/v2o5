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

/** Os parágrafos, a lista e a fonte de uma seção (guias e blog). */
export default function CorpoDaSecao({ secao }: { secao: SecaoDoGuia }) {
  const { paragrafos, lista, fonte } = secao;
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
      {fonte ? <p className="text-sm text-texto-secundario">Fonte: {fonte}</p> : null}
    </div>
  );
}
