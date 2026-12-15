import type { FonteDoGuia, SecaoDoGuia } from "@/conteudo/guias";
import { ofertaDa } from "@/conteudo/ofertas";

/**
 * Os posts do blog da V2O5 (03/12/2026), pela pauta de guias e blog de
 * 01/12: bastidor, prova e novidade da V2O5, de 400 a 700 palavras, datados
 * e sem revisão depois de publicados. Mesma linha do autor dos guias (Dyones
 * Oliveira, `/sobre#autor`) e uma saída só (um guia, um case ou `/precos`),
 * sem perguntas frequentes e sem a resposta em duas frases.
 *
 * Cada post vira uma rota do mapa de páginas (`paginas.ts`) e ganha um
 * `page.tsx` próprio em `src/app/blog/<slug>/`. Post com `rascunho: true`
 * leva `noindex`, fica fora do sitemap e devolve 404 em produção. Aprovado,
 * ganha o dia em `publicadoEm` e entra no ar sozinho nesse dia
 * (`lib/publicacao.ts`). O endereço `/blog` leva a `/guias` (herança do
 * WordPress) até o primeiro post entrar no ar; nesse dia vira o índice.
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
  /** Dia em que entra no ar (`AAAA-MM-DD`, Brasília); `null` enquanto é rascunho. */
  publicadoEm: string | null;
  atualizadoEm: string;
  rascunho: boolean;
}

const PRESENCA = ofertaDa("presenca");
const SITES = ofertaDa("sites");
const ATENDIMENTO = ofertaDa("atendimento");

const SEBRAE_PULSO = "https://agenciasebrae.com.br/dados/whatsapp-se-consolida-nas-vendas-on-line-enquanto-facebook-e-lojas-proprias-perdem-folego/";
const TIC_SITE = "https://cetic.br/pt/tics/pesquisa/2025/empresas/B6/";
const BRIGHTLOCAL = "https://www.brightlocal.com/research/local-consumer-review-survey/";

/**
 * Reescrito em 04/12/2026, no tom que o Dyones deu: o foco continua sendo
 * digitalizar, mas o post fala de posicionamento, de pôr o negócio no mapa e
 * de trazer as ferramentas de hoje, IA incluída, sem perder a essência do
 * pequeno negócio. Sem tabela de preços; a saída é o case.
 */
const NO_MAPA_SEM_PERDER_A_ESSENCIA: PostDoBlog = {
  slug: "pequeno-negocio-no-mapa-sem-perder-a-essencia",
  rota: "/blog/pequeno-negocio-no-mapa-sem-perder-a-essencia",
  titulo: "Pequeno negócio no mapa, sem perder o que o torna único",
  descricao:
    "O novo foco da V2O5: ajudar o pequeno negócio a ajustar o posicionamento, aparecer de fato no Google e usar as ferramentas de hoje sem perder a sua essência.",
  h1: "Seu negócio no mapa, sem perder o que o torna único",
  abertura:
    "Em novembro de 2026, estreitei o foco da V2O5. O trabalho continua sendo digitalizar, mas o escopo estava largo demais, e \"digitalizar\" sozinho diz pouco. O que eu quero fazer é mais preciso: ajudar o pequeno negócio a dizer com clareza quem ele é, a aparecer de fato quando alguém procura por ele e a trazer para dentro as ferramentas de hoje, inteligência artificial incluída, sem perder o que faz dele único.",
  secoes: [
    {
      id: "o-que-torna-unico",
      titulo: "O que o pequeno negócio tem e o grande não copia",
      paragrafos: [
        "O dono que conhece o cliente pelo nome, o mecânico que explica o defeito antes de trocar a peça, a confeitaria que lembra do bolo do aniversário do ano passado. Isso é posicionamento, mesmo quando ninguém chamou assim, e é o que faz o cliente voltar.",
        "O problema é que, na internet, esse negócio muitas vezes some ou fica com a cara de todos os outros. A conversa já acontece: na pesquisa Pulso dos Pequenos Negócios do Sebrae, de fevereiro e março de 2026, 82% dos donos apontaram o WhatsApp como o principal canal de comunicação e de vendas. Mas, pela TIC Empresas 2025, do Cetic.br, só 53% das empresas de 10 a 49 pessoas com acesso à internet têm site. O cliente novo precisa achar a porta antes de conhecer o que tem lá dentro.",
      ],
      fonte:
        "Sebrae, Pulso dos Pequenos Negócios, 12ª edição, publicada em 16/04/2026; Cetic.br, TIC Empresas 2025, publicada em 15/06/2026. Consultados em 04/12/2026.",
    },
    {
      id: "posicionamento",
      titulo: "Primeiro, o posicionamento",
      paragrafos: [
        "Antes de qualquer ferramenta, vem a parte que não se compra pronta. Eu começo por três perguntas:",
      ],
      lista: {
        numerada: true,
        itens: [
          "Para quem o seu negócio existe, e quem ele prefere não atender?",
          "O que você faz melhor do que o concorrente da outra rua?",
          "Por que alguém escolheria você, e com que palavras ele diria isso a um amigo?",
        ],
      },
      fechamento: [
        "As respostas viram o texto do perfil no Google, a página do site e o jeito de responder no WhatsApp. Tecnologia em cima de um posicionamento confuso só espalha a confusão mais rápido.",
      ],
    },
    {
      id: "no-mapa",
      titulo: "Depois, estar no mapa de fato",
      paragrafos: [
        `Estar no mapa é literal: aparecer no Google e no Maps quando alguém do bairro procura o que você faz, com horário, telefone, fotos reais e avaliações de quem comprou. Numa pesquisa da BrightLocal com consumidores dos Estados Unidos, 97% disseram ler avaliações de negócios locais. É disso que trata a [${PRESENCA.nome}](${PRESENCA.rota}).`,
        `E é figurado também: ter um lugar seu, que diga o que o perfil não comporta. Um [site](${SITES.rota}) bem feito, rápido no celular, com uma página para cada serviço, deixa de ser cartão de visita e passa a trabalhar enquanto você atende.`,
      ],
      fonte: "BrightLocal, Local Consumer Review Survey 2026, consultada em 04/12/2026.",
    },
    {
      id: "ferramentas-sem-perder-a-essencia",
      titulo: "As ferramentas de hoje, no jeito do seu negócio",
      paragrafos: [
        "A digitalização e a IA abriram uma porta que, até pouco tempo atrás, só a empresa grande atravessava: atender a qualquer hora, lembrar de cada cliente, medir de onde vem cada venda. Hoje o pequeno também pode, desde que a ferramenta se adapte ao negócio, e não o contrário.",
        `No [${ATENDIMENTO.nome}](${ATENDIMENTO.rota}), o agente responde com as informações e o tom que você aprovou, tira do caminho a pergunta repetida e passa a conversa para uma pessoa da sua equipe quando ela importa. Na [Motors Store](/cases/motors-store), revenda de seminovos em Curitiba, é assim que o Ney, o agente da loja, atende quem chega pelo WhatsApp e entrega ao vendedor um contato já qualificado. Quem fecha a venda continua sendo gente.`,
      ],
    },
    {
      id: "como-comeca",
      titulo: "Como começa",
      paragrafos: [
        "Começa por uma conversa. No [diagnóstico](/diagnostico), que é gratuito e leva 45 minutos, eu olho como o negócio aparece no Google, no site e no WhatsApp, e o que ele tem de único. Você sai com a recomendação por escrito do primeiro passo, e só segue comigo se fizer sentido.",
      ],
    },
  ],
  fontes: [
    { titulo: "Sebrae: Pulso dos Pequenos Negócios, 12ª edição (WhatsApp como canal de vendas)", url: SEBRAE_PULSO },
    { titulo: "Cetic.br, TIC Empresas 2025: empresas com website", url: TIC_SITE },
    { titulo: "BrightLocal: Local Consumer Review Survey 2026 (em inglês)", url: BRIGHTLOCAL },
  ],
  saida: { href: "/cases/motors-store", texto: "Ver o case da Motors Store" },
  publicadoEm: "2027-01-11",
  atualizadoEm: "2026-12-04",
  rascunho: false,
};

export const POSTS: PostDoBlog[] = [NO_MAPA_SEM_PERDER_A_ESSENCIA];

export function postDa(slug: string): PostDoBlog {
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) throw new Error(`Post fora do blog: ${slug}`);
  return post;
}
