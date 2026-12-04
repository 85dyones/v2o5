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

const SEBRAE_PULSO = "https://agenciasebrae.com.br/dados/whatsapp-se-consolida-nas-vendas-on-line-enquanto-facebook-e-lojas-proprias-perdem-folego/";
const TIC_SITE = "https://cetic.br/pt/tics/pesquisa/2025/empresas/B6/";
const BRIGHTLOCAL = "https://www.brightlocal.com/research/local-consumer-review-survey/";

const FOCO_EM_PEQUENOS_NEGOCIOS: PostDoBlog = {
  slug: "v2o5-agora-digitaliza-pequenos-negocios",
  rota: "/blog/v2o5-agora-digitaliza-pequenos-negocios",
  titulo: "V2O5 agora digitaliza pequenos negócios: o que mudou",
  descricao:
    "A V2O5 passou a focar em pequenos negócios: onde eles perdem cliente, as três soluções do Google ao WhatsApp, como o trabalho acontece e quanto custa começar.",
  h1: "A V2O5 agora digitaliza pequenos negócios: o que mudou e por quê",
  abertura:
    "Em novembro de 2026, decidi estreitar o foco da V2O5. A empresa passa a digitalizar pequenos negócios: fazer o cliente encontrar a empresa e fazer a empresa atender bem quem chega. Abaixo, o que me levou a isso, como o trabalho acontece e quanto custa começar.",
  secoes: [
    {
      id: "onde-se-perde-cliente",
      titulo: "Onde o pequeno negócio perde cliente",
      paragrafos: [
        "O pequeno negócio já vende pela internet, só que quase tudo passa pelo WhatsApp. Na pesquisa Pulso dos Pequenos Negócios do Sebrae, feita entre fevereiro e março de 2026, 82% dos donos apontaram o WhatsApp como o principal canal de comunicação e de vendas. Já o site é menos comum: pela TIC Empresas 2025, do Cetic.br, 53% das empresas de 10 a 49 pessoas com acesso à internet têm um.",
        "Na clínica, na oficina, no salão ou na loja de bairro, a perda costuma aparecer em quatro pontos:",
      ],
      lista: {
        numerada: true,
        itens: [
          "O cliente procura no Google e não acha a empresa, ou acha o concorrente.",
          "Acha, mas com horário, telefone ou endereço errado.",
          "Chama no WhatsApp e espera horas, ou a conversa se perde entre o celular de duas pessoas.",
          "Compra uma vez e ninguém chama de volta quando faria sentido comprar de novo.",
        ],
      },
      fonte:
        "Sebrae, Pulso dos Pequenos Negócios, 12ª edição, publicada em 16/04/2026; Cetic.br, TIC Empresas 2025, publicada em 15/06/2026. Consultados em 04/12/2026.",
    },
    {
      id: "tres-solucoes",
      titulo: "Três soluções, na ordem do caminho do cliente",
      paragrafos: [
        "A oferta ficou com três soluções, uma para cada trecho do caminho: o cliente encontra a empresa, chega até ela e conversa com ela.",
      ],
      lista: {
        numerada: true,
        itens: [
          "[Presença Digital Local](/presenca-digital-local): o Perfil da Empresa no Google, as redes e o WhatsApp com as informações certas, e o pedido de avaliação a quem comprou. Avaliação pesa: numa pesquisa da BrightLocal com consumidores dos Estados Unidos, 97% disseram ler avaliações de negócios locais.",
          "[Sites & Integrações](/criacao-de-sites): o site próprio, da página única ao site ligado ao sistema que a empresa já usa.",
          "[Atendimento com IA](/agente-de-ia-para-whatsapp): o WhatsApp organizado, um agente de IA que responde com o que a empresa aprovou, a passagem para a pessoa certa da equipe e o contato de volta com quem sumiu ou pode comprar de novo.",
        ],
      },
    },
    {
      id: "como-funciona",
      titulo: "Como o trabalho acontece",
      paragrafos: ["Qualquer uma das três segue o mesmo caminho, e você sabe o que esperar em cada etapa:"],
      lista: {
        numerada: true,
        itens: [
          "Diagnóstico gratuito de 45 minutos: eu olho o Google, o site e o WhatsApp do negócio e digo onde ele perde cliente primeiro.",
          "Proposta por escrito: a solução, o que entra, o que fica de fora, o prazo e o valor. Se não fizer sentido seguir, a conversa termina ali.",
          "Implantação em etapas, com a sua aprovação em cada uma. Site e agente rodam num endereço ou num número de teste antes de ir ao ar. Uma landing page costuma ficar pronta em uma a duas semanas, e um agente de IA, em três a quatro.",
          "Entrega com treinamento da equipe e uma rodada de ajustes com o uso real.",
          "Continuidade, se você quiser: planos mensais opcionais, com horas e prazo de resposta escritos.",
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
        `Os preços de referência continuam públicos. Hoje, a ${PRESENCA_ESSENCIAL.nome} sai ${precoEmTexto(PRESENCA_ESSENCIAL.preco)}, a ${LANDING.nome}, ${precoEmTexto(LANDING.preco)}, e o ${ATENDIMENTO_ESSENCIAL.nome}, ${precoEmTexto(ATENDIMENTO_ESSENCIAL.preco)}. Custos de terceiros, como domínio, mensagens do WhatsApp e uso da IA, aparecem discriminados na proposta.`,
      ],
    },
  ],
  fontes: [
    { titulo: "Sebrae: Pulso dos Pequenos Negócios, 12ª edição (WhatsApp como canal de vendas)", url: SEBRAE_PULSO },
    { titulo: "Cetic.br, TIC Empresas 2025: empresas com website", url: TIC_SITE },
    { titulo: "BrightLocal: Local Consumer Review Survey 2026 (em inglês)", url: BRIGHTLOCAL },
  ],
  saida: { href: "/precos", texto: "Ver os preços" },
  publicadoEm: null,
  atualizadoEm: "2026-12-04",
  rascunho: true,
};

export const POSTS: PostDoBlog[] = [FOCO_EM_PEQUENOS_NEGOCIOS];

export function postDa(slug: string): PostDoBlog {
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) throw new Error(`Post fora do blog: ${slug}`);
  return post;
}
