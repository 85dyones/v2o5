import { ofertaDa } from "@/conteudo/ofertas";
import { precoEmTexto } from "@/conteudo/precos";

/**
 * Os guias da V2O5 (01/12/2026), no molde do brief de
 * `docs/2026-10-28-guias-primeira-onda.md`: H1 igual à busca, resposta em duas
 * frases logo abaixo, de três a seis seções, de três a cinco perguntas iguais
 * às do schema, autor Dyones Oliveira (`/sobre#autor`) e uma saída comercial.
 *
 * Cada guia vira uma rota do mapa de páginas (`paginas.ts`) e ganha um
 * `page.tsx` próprio em `src/app/guias/<slug>/`. Guia com `rascunho: true`
 * leva `noindex`, fica fora do sitemap e devolve 404 em produção: só aparece
 * nas prévias da Vercel até o Dyones aprovar o texto.
 *
 * Os números dos cases ficam escritos aqui (`case.ts` importa `home.ts`, e o
 * mapa de páginas importa este arquivo); `tests/guias.test.ts` confere cada
 * um contra `case.ts`. Os preços saem de `ofertas.ts`.
 *
 * Link interno no texto: `[texto](/rota)`, sempre para uma rota do mapa.
 */

export interface SecaoDoGuia {
  /** O `id` do H2, que é a âncora do índice. */
  id: string;
  titulo: string;
  paragrafos: string[];
  lista?: { numerada: boolean; itens: string[] };
  /** De onde vêm os números ou a regra da seção, com a data da leitura. */
  fonte?: string;
}

export interface PerguntaDoGuia {
  pergunta: string;
  resposta: string;
}

export interface FonteDoGuia {
  titulo: string;
  url: string;
}

export interface Guia {
  slug: string;
  rota: string;
  /** O `<title>` (até 60 caracteres, antes do sufixo da marca). */
  titulo: string;
  /** A meta description, de 150 a 160 caracteres. */
  descricao: string;
  h1: string;
  /** A busca principal que o guia disputa (`docs/2026-10-28-plano-guias-e-perfis.md`). */
  palavraChave: string;
  /** A resposta direta, em duas frases, logo abaixo do H1. */
  resposta: string;
  secoes: SecaoDoGuia[];
  perguntas: PerguntaDoGuia[];
  fontes: FonteDoGuia[];
  /** A saída comercial: a solução que resolve o assunto do guia. */
  saida: { href: string; texto: string };
  /** Data de publicação; `null` enquanto é rascunho. */
  publicadoEm: string | null;
  atualizadoEm: string;
  rascunho: boolean;
}

const ATENDIMENTO = ofertaDa("atendimento");
const [ESSENCIAL, INTEGRADO] = ATENDIMENTO.pacotes;
const PRECOS_DO_ATENDIMENTO = `o ${ESSENCIAL.nome} sai ${precoEmTexto(ESSENCIAL.preco)} e o ${INTEGRADO.nome}, ${precoEmTexto(INTEGRADO.preco)}`;

const CHATBOT_PARA_WHATSAPP: Guia = {
  slug: "chatbot-para-whatsapp",
  rota: "/guias/chatbot-para-whatsapp",
  titulo: "Chatbot para WhatsApp ou agente de IA: o que muda",
  descricao:
    "Chatbot de menu ou agente de IA no WhatsApp: como cada um funciona, quando o menu basta, o que a regra de 2026 permite e o que perguntar antes de contratar.",
  h1: "Chatbot para WhatsApp ou agente de IA: o que muda para o seu negócio",
  palavraChave: "chatbot whatsapp",
  resposta:
    "Um chatbot de menu segue botões e números fixos, enquanto um agente de IA entende o que o cliente escreve e responde com as informações que a empresa aprovou. O menu basta quando os pedidos cabem em poucas opções, e o agente vale a pena quando o cliente pergunta de tudo, a qualquer hora, e espera resposta na hora.",
  secoes: [
    {
      id: "chatbot-de-menu",
      titulo: "Como funciona o chatbot de menu",
      paragrafos: [
        "O chatbot de menu mostra uma lista de opções e leva a pessoa pelo caminho que ela escolhe: digite 1 para orçamento, 2 para horários, 3 para falar com alguém. Ele não interpreta texto livre. Quando a mensagem foge das opções, o menu repete a pergunta ou passa a conversa para uma pessoa.",
        "Funciona bem quando o assunto é previsível. Na [16ª Vara Cível de Curitiba](/cases/16-vara-civel), a V2O5 montou uma triagem de menu, sem IA: quem chama escolhe o assunto, preenche os dados pedidos e o pedido chega ao setor certo. De 07/01 a 13/10/2026 foram 950 conversas, 345 pedidos com os dados completos e 118 encaminhados direto a um de oito setores.",
      ],
      fonte: "Sistema de atendimento da serventia, lido em 14/10/2026.",
    },
    {
      id: "agente-de-ia",
      titulo: "Como funciona o agente de IA",
      paragrafos: [
        "O agente de IA lê a mensagem como ela chega, com erro de digitação e tudo, e responde com base no que a empresa ensinou: preços, horários, regras, estoque ou catálogo. Um agente bem montado só fala do que está nessa base, diz quando não sabe e chama uma pessoa da equipe com o resumo da conversa.",
        "Na [Motors Store](/cases/motors-store), revenda de seminovos em Curitiba, o agente se chama Ney. Desde 21/10, ele atendeu 125 clientes no WhatsApp e respondeu em até um minuto 93 de 100 primeiras mensagens, com mediana de 38 segundos. Desde 04/11, entregou 37 contatos já qualificados ao CRM da loja.",
      ],
      fonte: "Banco de dados da Motors Store, lido em 17/11/2026.",
    },
    {
      id: "quando-usar",
      titulo: "Quando o menu basta e quando o agente vale a pena",
      paragrafos: ["O que decide é o tipo de pergunta que chega ao seu WhatsApp."],
      lista: {
        numerada: false,
        itens: [
          "O menu basta quando os pedidos cabem em poucas opções, como marcar horário, pedir segunda via ou escolher um setor, e alguém da equipe responde no horário comercial.",
          "O agente vale a pena quando o cliente pergunta de tudo, em texto livre, inclusive à noite e no fim de semana, e quem demora a responder perde a venda.",
          "Os dois juntos funcionam quando há pedidos comuns e perguntas soltas: botões para os primeiros e o agente para o resto.",
        ],
      },
    },
    {
      id: "regra-do-whatsapp",
      titulo: "O que a regra do WhatsApp permite desde janeiro de 2026",
      paragrafos: [
        "Em outubro de 2025, a Meta mudou os termos da API do WhatsApp Business. Desde 15/01/2026, empresas de IA não podem usar a API quando a IA é a função principal do que oferecem, como um assistente de uso geral, com exceção dos números do Brasil e da Europa.",
        "No agente que atende os clientes de um negócio, a IA serve ao atendimento sobre produtos, horários e pedidos. Pelos termos, a proibição vale só quando a IA é a função principal oferecida.",
      ],
      fonte: "Termos da Solução Empresarial do WhatsApp, da Meta, modificados em 06/03/2026 e consultados em 02/12/2026.",
    },
    {
      id: "antes-de-contratar",
      titulo: "O que perguntar antes de contratar",
      paragrafos: [
        "A conexão pode ser pela API oficial do WhatsApp, oferecida pela Meta, ou por ferramentas como a Evolution API, que a V2O5 usa nos dois cases. Vale saber qual é a sua, porque cada uma tem regras e custos diferentes.",
        "Cinco perguntas mostram se o atendimento vai ajudar o cliente ou travar a conversa:",
      ],
      lista: {
        numerada: true,
        itens: [
          "Por onde o número se liga ao WhatsApp, e o que acontece se a conexão cair?",
          "De onde saem as respostas, e o que o agente faz quando não sabe?",
          "Como a conversa passa para uma pessoa da equipe, e ela recebe o histórico inteiro?",
          "Onde fica o registro de cada cliente: numa planilha, num CRM ou só no celular?",
          "Quem ajusta o roteiro depois da entrega, e quanto custam o uso da IA e as mensagens do WhatsApp?",
        ],
      },
    },
    {
      id: "sozinho-ou-com-ajuda",
      titulo: "O que dá para fazer sozinho e quando chamar alguém",
      paragrafos: [
        "Sozinho, dá para começar pelo aplicativo WhatsApp Business, que é gratuito: mensagem de saudação, mensagem de ausência, respostas rápidas e etiquetas já encurtam a espera de quem chama.",
        `Vale chamar alguém quando as mesmas perguntas tomam horas do dia, quando a conversa precisa chegar a um sistema (agenda, estoque ou CRM) ou quando mais de uma pessoa atende o mesmo número. No [Atendimento com IA](/agente-de-ia-para-whatsapp) da V2O5, ${PRECOS_DO_ATENDIMENTO}. O uso da IA e as mensagens do WhatsApp vêm pelo valor do provedor, discriminados na proposta.`,
      ],
    },
  ],
  perguntas: [
    {
      pergunta: "Chatbot e agente de IA são a mesma coisa?",
      resposta:
        "Não. O chatbot de menu segue opções fixas, e o agente de IA entende texto livre e responde com as informações do negócio. Os dois podem rodar no mesmo número.",
    },
    {
      pergunta: "O agente de IA pode inventar resposta?",
      resposta:
        "Pode, se for montado sem limites. Um agente bem montado responde só com o que a empresa aprovou, diz quando não sabe e passa a conversa para uma pessoa da equipe.",
    },
    {
      pergunta: "Posso usar IA no WhatsApp da minha empresa depois da mudança de 2026?",
      resposta:
        "Pelos termos da Meta, desde 15/01/2026 a API barra empresas de IA quando a IA é a função principal do que oferecem, com exceção dos números do Brasil e da Europa. Pela leitura dos termos, o agente que atende os clientes de um negócio fica fora da proibição, porque ali a IA serve ao atendimento.",
    },
    {
      pergunta: "Quanto custa um agente de IA para WhatsApp?",
      resposta: `Na V2O5, ${PRECOS_DO_ATENDIMENTO}. O uso da IA e as mensagens do WhatsApp vêm pelo valor do provedor e aparecem discriminados na proposta.`,
    },
  ],
  fontes: [
    {
      titulo: "Meta: Termos da Solução Empresarial do WhatsApp (em inglês)",
      url: "https://www.whatsapp.com/legal/business-solution-terms",
    },
    { titulo: "Case Motors Store: o agente Ney e os números lidos no banco da loja", url: "/cases/motors-store" },
    { titulo: "Case 16ª Vara Cível: a triagem de menu e as contagens do sistema de atendimento", url: "/cases/16-vara-civel" },
  ],
  saida: { href: ATENDIMENTO.rota, texto: "Ver o Atendimento com IA" },
  publicadoEm: null,
  atualizadoEm: "2026-12-03",
  rascunho: true,
};

export const GUIAS: Guia[] = [CHATBOT_PARA_WHATSAPP];

export function guiaDa(slug: string): Guia {
  const guia = GUIAS.find((g) => g.slug === slug);
  if (!guia) throw new Error(`Guia que não existe: ${slug}`);
  return guia;
}

/** Os pedaços de um parágrafo: texto puro ou link interno `[texto](/rota)`. */
export function pedacosDo(paragrafo: string): ({ texto: string } | { texto: string; href: string })[] {
  const pedacos: ({ texto: string } | { texto: string; href: string })[] = [];
  let resto = paragrafo;
  for (const m of paragrafo.matchAll(/\[([^\]]+)\]\((\/[^)\s]*)\)/g)) {
    const [inteiro, texto, href] = m;
    const [antes, depois] = [resto.slice(0, resto.indexOf(inteiro)), resto.slice(resto.indexOf(inteiro) + inteiro.length)];
    if (antes) pedacos.push({ texto: antes });
    pedacos.push({ texto, href });
    resto = depois;
  }
  if (resto) pedacos.push({ texto: resto });
  return pedacos;
}

/** O parágrafo como o leitor vê, sem a marcação dos links. */
export const textoDo = (paragrafo: string) => pedacosDo(paragrafo).map((p) => p.texto).join("");
