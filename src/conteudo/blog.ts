import type { FonteDoGuia, SecaoDoGuia } from "@/conteudo/guias";
import { ofertaDa, PLANOS_DE_CONTINUIDADE } from "@/conteudo/ofertas";
import { mensalEmTexto, precoEmTexto } from "@/conteudo/precos";

/**
 * Os posts do blog da V2O5 (03/12/2026), pela pauta de guias e blog de
 * 01/12: bastidor, prova e novidade da V2O5, de 400 a 700 palavras, datados
 * e sem revisão depois de publicados. Mesma linha do autor dos guias (Dyones
 * Oliveira, `/sobre#autor`) e uma saída só (um guia, um case ou `/precos`),
 * sem perguntas frequentes e sem a resposta em duas frases.
 *
 * Cada post vira uma rota do mapa de páginas (`paginas.ts`) e ganha um
 * `page.tsx` próprio em `src/app/blog/<slug>/`. Post com `rascunho: true`
 * leva `noindex`, fica fora do sitemap e devolve 404 em produção. O endereço
 * `/blog` segue redirecionando para `/guias` (herança do WordPress) até o
 * primeiro post sair; nesse dia entram o índice `/blog` e a trilha
 * Início › Blog › post.
 *
 * Os preços saem de `ofertas.ts`. Link interno no texto: `[texto](/rota)`,
 * sempre para uma rota do mapa, como nos guias.
 */

export interface PostDoBlog {
  slug: string;
  rota: string;
  /** O `<title>` (até 60 caracteres, antes do sufixo da marca). */
  titulo: string;
  /** A meta description, de 150 a 160 caracteres. */
  descricao: string;
  h1: string;
  /** O parágrafo de abertura, logo abaixo do H1. */
  abertura: string;
  secoes: SecaoDoGuia[];
  fontes: FonteDoGuia[];
  /** A saída: um guia, um case ou `/precos`. */
  saida: { href: string; texto: string };
  /** Data de publicação; `null` enquanto é rascunho. */
  publicadoEm: string | null;
  atualizadoEm: string;
  rascunho: boolean;
}

const [PRESENCA_ESSENCIAL] = ofertaDa("presenca").pacotes;
const [LANDING] = ofertaDa("sites").pacotes;
const [ATENDIMENTO_ESSENCIAL] = ofertaDa("atendimento").pacotes;
const CUIDADO_TECNICO = PLANOS_DE_CONTINUIDADE.find((p) => p.nome === "Cuidado Técnico")!;

const FOCO_EM_PEQUENOS_NEGOCIOS: PostDoBlog = {
  slug: "v2o5-agora-digitaliza-pequenos-negocios",
  rota: "/blog/v2o5-agora-digitaliza-pequenos-negocios",
  titulo: "V2O5 agora digitaliza pequenos negócios: o que mudou",
  descricao:
    "A V2O5 passou a focar em pequenos negócios, com três soluções do Google ao WhatsApp e preço público. O que entrou, o que saiu da oferta e por que a mudança.",
  h1: "A V2O5 agora digitaliza pequenos negócios: o que mudou e por quê",
  abertura:
    "Em novembro de 2026, decidi estreitar o foco da V2O5. A empresa passa a digitalizar pequenos negócios: fazer o cliente encontrar a empresa e fazer a empresa atender bem quem chega.",
  secoes: [
    {
      id: "por-que-mudar",
      titulo: "Por que mudar",
      paragrafos: [
        "A oferta tinha ficado ampla demais. Havia o Sprint de Eficiência, gestão de anúncios, produção de conteúdo e projeto sob medida, e muita conversa começava com a explicação do que a V2O5 fazia, antes de chegar ao problema de quem estava do outro lado.",
        "E o que pesa no pequeno negócio local cabe em quatro pontos: ele perde cliente quando não é achado, quando mostra informação errada, quando demora para responder no WhatsApp e quando deixa sumir quem já comprou uma vez.",
        "Por isso o público principal agora é o pequeno negócio local que vende pelo WhatsApp e vive de recompra: a clínica, a oficina, o salão, a loja do bairro. A frase que resume a V2O5 também mudou para \"Digitalização para pequenos negócios\".",
      ],
    },
    {
      id: "tres-solucoes",
      titulo: "Três soluções, na ordem do caminho do cliente",
      paragrafos: [
        "A oferta ficou com três soluções, na ordem em que o cliente encontra a empresa, chega até ela e conversa com ela.",
      ],
      lista: {
        numerada: true,
        itens: [
          "[Presença Digital Local](/presenca-digital-local): coloca o negócio no mapa, com o Perfil da Empresa no Google, as redes e o WhatsApp organizados e o pedido de avaliação aos clientes.",
          "[Sites & Integrações](/criacao-de-sites): o site próprio, da página única ao site ligado ao sistema que a empresa já usa.",
          "[Atendimento com IA](/agente-de-ia-para-whatsapp): o WhatsApp organizado, um agente de IA que responde e qualifica, a passagem para a pessoa certa da equipe e o contato de volta com quem sumiu ou pode comprar de novo.",
        ],
      },
    },
    {
      id: "o-que-saiu",
      titulo: "O que saiu e o que ficou",
      paragrafos: [
        "Saíram da vitrine o Sprint de Eficiência, a Presença Assistida e a gestão de anúncios. Projetos sob medida, como a renovação do site da 16ª Vara Cível, continuam por proposta, fora da tabela.",
        "A revenda de veículos segue como o segmento com case. O [case da Motors Store](/cases/motors-store) mostra as três peças juntas: o site ligado ao estoque, o Ney, agente de IA da loja, atendendo e qualificando quem chega pelo WhatsApp, e o contato indo para o CRM com a origem e o carro de interesse.",
        `A manutenção depois da entrega fica nos planos de [continuidade](/continuidade), a partir do ${CUIDADO_TECNICO.nome}, de ${mensalEmTexto(CUIDADO_TECNICO.mensal)}. Cada solução pode ser contratada sozinha, na ordem que fizer sentido para o negócio.`,
      ],
    },
    {
      id: "preco-na-pagina",
      titulo: "Preço na página, antes da conversa",
      paragrafos: [
        `Os preços de referência continuam públicos. Hoje, a ${PRESENCA_ESSENCIAL.nome} sai ${precoEmTexto(PRESENCA_ESSENCIAL.preco)}, a ${LANDING.nome}, ${precoEmTexto(LANDING.preco)}, e o ${ATENDIMENTO_ESSENCIAL.nome}, ${precoEmTexto(ATENDIMENTO_ESSENCIAL.preco)}.`,
        "Para quem ainda não sabe por onde começar, o diagnóstico gratuito de 45 minutos segue como a porta de entrada. Nele, eu olho o Google, o site e o WhatsApp do negócio e digo onde ele perde cliente primeiro.",
      ],
    },
  ],
  fontes: [],
  saida: { href: "/precos", texto: "Ver os preços" },
  publicadoEm: null,
  atualizadoEm: "2026-12-03",
  rascunho: true,
};

export const POSTS: PostDoBlog[] = [FOCO_EM_PEQUENOS_NEGOCIOS];

export function postDa(slug: string): PostDoBlog {
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) throw new Error(`Post fora do blog: ${slug}`);
  return post;
}
