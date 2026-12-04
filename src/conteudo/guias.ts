import { ofertaDa, PLANOS_DE_CONTINUIDADE } from "@/conteudo/ofertas";
import { mensalEmTexto, precoEmTexto } from "@/conteudo/precos";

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
  /**
   * Uma tabela de comparação ou de custos. A primeira coluna nomeia a linha.
   * A legenda é lida pelo leitor de tela.
   */
  tabela?: { legenda: string; colunas: string[]; linhas: string[][] };
  /** Os parágrafos que fecham a seção, depois da lista ou da tabela. */
  fechamento?: string[];
  /** De onde vêm os números ou a regra da seção, com a data da leitura. */
  fonte?: string;
}

/**
 * Um preço de terceiro citado no guia (domínio, hospedagem, mensagens do
 * WhatsApp): o valor como aparece no texto, de quem é e a página lida, que
 * também entra nas fontes do guia. É o único "R$" de fora da tabela da V2O5.
 */
export interface PrecoDeTerceiro {
  /** Como aparece no texto: "R$ 40". */
  valor: string;
  deQuem: string;
  url: string;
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
  /** Os preços de terceiros citados, cada um com a página de onde saiu. */
  precosDeTerceiros: PrecoDeTerceiro[];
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
const [, MONITORADAS, EVOLUCAO] = PLANOS_DE_CONTINUIDADE;

const META_PRECOS = "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing";
const META_PRECOS_SEM_MODELO = "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/";
const META_NUMEROS = "https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/phone-numbers/";
const META_LIMITES = "https://developers.facebook.com/documentation/business-messaging/whatsapp/messaging-limits";
const WHATSAPP_APP = "https://www.whatsappbusiness.com/products/business-app-features/";
const WHATSAPP_APARELHOS = "https://faq.whatsapp.com/395911122612120/?cms_platform=android";
const OPENAI_PRECOS = "https://developers.openai.com/api/docs/pricing.md";
const ANTHROPIC_PRECOS = "https://platform.claude.com/docs/en/about-claude/pricing";
const OPINION_BOX = "https://blog.opinionbox.com/pesquisa-whatsapp-no-brasil/";

const CHATBOT_PARA_WHATSAPP: Guia = {
  slug: "chatbot-para-whatsapp",
  rota: "/guias/chatbot-para-whatsapp",
  titulo: "Chatbot para WhatsApp ou agente de IA: o que muda",
  descricao:
    "Chatbot de menu ou agente de IA no WhatsApp: quando cada um resolve, quanto custa por mês, como é a implantação e o que a regra de 2026 permite no seu número.",
  h1: "Chatbot para WhatsApp ou agente de IA: o que muda para o seu negócio",
  palavraChave: "chatbot whatsapp",
  resposta:
    "Um chatbot de menu segue botões e números fixos, enquanto um agente de IA entende o que o cliente escreve e responde com as informações que a empresa aprovou. O menu basta quando os pedidos cabem em poucas opções, e o agente vale a pena quando o cliente pergunta de tudo, a qualquer hora, e espera resposta na hora.",
  secoes: [
    {
      id: "menu-ou-agente",
      titulo: "Menu, agente de IA ou os dois: qual resolve o seu caso",
      paragrafos: [
        "O WhatsApp já é onde o cliente fala com as empresas: numa pesquisa da Opinion Box de julho de 2026, 77% dos usuários disseram já se comunicar com marcas pelo aplicativo. A dúvida é quem responde do outro lado.",
        "O chatbot de menu mostra opções e leva a pessoa pelo caminho que ela escolhe: digite 1 para orçamento, 2 para horários, 3 para falar com alguém. Ele não interpreta texto livre. Na [16ª Vara Cível de Curitiba](/cases/16-vara-civel), a V2O5 montou uma triagem assim, sem IA: de 07/01 a 13/10/2026 foram 950 conversas, 345 pedidos com os dados completos e 118 encaminhados direto a um de oito setores.",
        "O agente de IA lê a mensagem como ela chega, com erro de digitação e tudo, e responde com base no que a empresa ensinou: preços, horários, regras, estoque ou catálogo. Na [Motors Store](/cases/motors-store), revenda de seminovos em Curitiba, o agente se chama Ney. Desde 21/10, ele atendeu 125 clientes no WhatsApp e respondeu em até um minuto 93 de 100 primeiras mensagens, com mediana de 38 segundos. Desde 04/11, entregou 37 contatos já qualificados ao CRM da loja.",
      ],
      tabela: {
        legenda: "Quando usar chatbot de menu, agente de IA ou os dois",
        colunas: ["O que chega ao seu WhatsApp", "O que resolve"],
        linhas: [
          ["Pedidos que cabem em poucas opções: marcar horário, pedir segunda via, escolher um setor", "Menu, com a equipe respondendo no horário comercial"],
          ["Perguntas em texto livre, inclusive à noite e no fim de semana, em que quem demora perde a venda", "Agente de IA, que chama uma pessoa quando não sabe"],
          ["Os dois tipos no mesmo número", "Botões para os pedidos comuns e o agente para o resto"],
        ],
      },
      fonte:
        "Opinion Box, pesquisa WhatsApp no Brasil 2026, publicada em 05/10/2026; Sistema de atendimento da serventia, lido em 14/10/2026. Banco de dados da Motors Store, lido em 17/11/2026.",
    },
    {
      id: "quanto-custa-por-mes",
      titulo: "Quanto custa por mês, além da implantação",
      paragrafos: [
        "Pela API oficial do WhatsApp, a conta de todo mês tem duas partes que não dependem de quem monta o agente: as mensagens, cobradas pela Meta, e o uso da IA, cobrado pelo provedor do modelo. Os valores abaixo são os publicados por eles.",
      ],
      tabela: {
        legenda: "Custos mensais de um agente de IA no WhatsApp, com valores consultados em 04/12/2026",
        colunas: ["Item", "Quanto custa", "Quem cobra"],
        linhas: [
          ["Respostas às conversas que o cliente começa", "As primeiras 1.000 mensagens do mês são grátis em cada número; a partir da 1.001ª, US$ 0,0068 por mensagem para o Brasil", "Meta"],
          ["Mensagens que a empresa envia por modelo aprovado: lembrete, confirmação, promoção", "Utilidade, US$ 0,0068 por mensagem; marketing tem tabela própria, por país", "Meta"],
          ["Uso da IA", "Cerca de US$ 0,004 por conversa de dez trocas num modelo de baixo custo, ou US$ 3,75 a cada mil conversas", "Provedor do modelo de IA"],
          ["Acompanhamento e ajustes do agente", `Opcional: ${MONITORADAS.nome}, ${mensalEmTexto(MONITORADAS.mensal)}, ou ${EVOLUCAO.nome}, ${mensalEmTexto(EVOLUCAO.mensal)}`, "V2O5"],
        ],
      },
      fechamento: [
        "Desde 01/10/2026, a Meta cobra também as respostas de atendimento depois das primeiras mil do mês, e desde julho de 2026 passou, aos poucos, a faturar em reais as contas do Brasil. Cada resposta do agente é uma mensagem: cem conversas de dez trocas já usam as mil mensagens grátis do mês, e daí em diante a mensagem pesa mais que a IA. Na V2O5, os dois custos aparecem discriminados na proposta, com um teto mensal combinado e aviso antes de ultrapassá-lo.",
      ],
      fonte:
        "Meta, páginas de preços da plataforma do WhatsApp, atualizadas em 28 e 30/09/2026; páginas de preço da OpenAI e da Anthropic para os modelos de menor custo. Consultadas em 04/12/2026. A conta da IA usa 3.000 tokens de entrada e 150 de saída por troca, sem cache.",
    },
    {
      id: "como-e-a-implantacao",
      titulo: "Como é a implantação, passo a passo",
      paragrafos: ["Um agente que responde bem depende mais da preparação que da tecnologia. Na V2O5, a implantação segue estas etapas:"],
      lista: {
        numerada: true,
        itens: [
          "Diagnóstico de 45 minutos, gratuito: o que a equipe responde hoje, quantas vezes por dia e em que ponto o cliente desiste.",
          "Levantamento: você manda as perguntas que mais chegam, os preços, os horários e as regras do negócio e, se puder, conversas reais exportadas do WhatsApp. É daí que sai a base de conhecimento.",
          "Conta e número na Meta: a empresa precisa de um portfólio empresarial e de um número com nome de exibição que não esteja em uso no aplicativo do WhatsApp, ou que saia dele antes. A conta nova começa podendo iniciar conversa com até 250 pessoas por dia, e a verificação da empresa ajuda a subir esse limite.",
          "Base e roteiro: escritos no tom da empresa e aprovados por você, com o que o agente não responde e quando ele chama uma pessoa.",
          "Teste com a equipe: o agente roda num número de teste da V2O5 até a equipe aprovar as respostas.",
          "No ar: o agente entra no número oficial, a equipe é treinada e a primeira rodada de ajustes usa as conversas reais.",
        ],
      },
      fechamento: [
        "O que mais atrasa costuma ser o material da segunda etapa e a conta na Meta, que pede documentos da empresa. O prazo de cada etapa vai escrito na proposta.",
      ],
      fonte: "Meta, documentação de números e de limites de mensagens da API do WhatsApp, atualizada em 21/05/2026 e consultada em 04/12/2026.",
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
          "Quem ajusta o roteiro depois da entrega, e quanto custam por mês o uso da IA e as mensagens do WhatsApp?",
        ],
      },
    },
    {
      id: "sozinho-ou-com-ajuda",
      titulo: "O que dá para fazer sozinho e quando chamar alguém",
      paragrafos: ["Antes de qualquer robô, o aplicativo WhatsApp Business, gratuito, já encurta a espera de quem chama:"],
      lista: {
        numerada: false,
        itens: [
          "Mensagem de saudação para quem chama pela primeira vez.",
          "Mensagem de ausência fora do horário, dizendo quando a empresa responde.",
          "Respostas rápidas para as perguntas que se repetem.",
          "Etiquetas para separar orçamento, pedido e pós-venda.",
          "Catálogo com os produtos ou serviços e os preços.",
        ],
      },
      fechamento: [
        "O aplicativo funciona em até quatro aparelhos ligados à mesma conta. Vale chamar alguém quando as mesmas perguntas tomam horas do dia, quando a conversa precisa chegar a um sistema (agenda, estoque ou CRM) ou quando mais gente atende o mesmo número.",
        `No [Atendimento com IA](/agente-de-ia-para-whatsapp) da V2O5, ${PRECOS_DO_ATENDIMENTO}. O uso da IA e as mensagens do WhatsApp vêm pelo valor do provedor, discriminados na proposta.`,
      ],
      fonte: "WhatsApp Business, páginas de recursos do aplicativo e de aparelhos conectados, consultadas em 04/12/2026.",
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
      resposta: `Na V2O5, ${PRECOS_DO_ATENDIMENTO}. Por mês, a Meta cobra as respostas a partir da milésima primeira mensagem de atendimento em cada número, e a IA de um modelo de baixo custo fica perto de US$ 4 a cada mil conversas.`,
    },
    {
      pergunta: "Quanto tempo leva para colocar um agente no ar?",
      resposta:
        "Depende de duas coisas: o material do negócio (perguntas, preços e regras) e a conta na Meta, que pede documentos da empresa. O prazo vai na proposta, e o agente só entra no número oficial depois que a equipe aprova as respostas no número de teste.",
    },
  ],
  fontes: [
    { titulo: "Meta: Termos da Solução Empresarial do WhatsApp (em inglês)", url: "https://www.whatsapp.com/legal/business-solution-terms" },
    { titulo: "Meta: preços da plataforma do WhatsApp (em inglês)", url: META_PRECOS },
    { titulo: "Meta: preços das mensagens sem modelo e de atendimento (em inglês)", url: META_PRECOS_SEM_MODELO },
    { titulo: "Meta: números de telefone na API do WhatsApp (em inglês)", url: META_NUMEROS },
    { titulo: "Meta: limites de mensagens da API do WhatsApp (em inglês)", url: META_LIMITES },
    { titulo: "WhatsApp Business: recursos do aplicativo (em inglês)", url: WHATSAPP_APP },
    { titulo: "WhatsApp: aparelhos conectados no WhatsApp Business", url: WHATSAPP_APARELHOS },
    { titulo: "OpenAI: preços da API (em inglês)", url: OPENAI_PRECOS },
    { titulo: "Anthropic: preços da API (em inglês)", url: ANTHROPIC_PRECOS },
    { titulo: "Opinion Box: pesquisa WhatsApp no Brasil 2026", url: OPINION_BOX },
    { titulo: "Case Motors Store: o agente Ney e os números lidos no banco da loja", url: "/cases/motors-store" },
    { titulo: "Case 16ª Vara Cível: a triagem de menu e as contagens do sistema de atendimento", url: "/cases/16-vara-civel" },
  ],
  precosDeTerceiros: [],
  saida: { href: ATENDIMENTO.rota, texto: "Ver o Atendimento com IA" },
  publicadoEm: null,
  atualizadoEm: "2026-12-04",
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
