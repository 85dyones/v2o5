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
 * nas prévias da Vercel até o Dyones aprovar o texto. Aprovado, ganha o dia
 * em `publicadoEm` e entra no ar sozinho nesse dia (`lib/publicacao.ts`).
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
  /** Dia em que entra no ar (`AAAA-MM-DD`, Brasília); `null` enquanto é rascunho. */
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
const WHATSAPP_TERMOS = "https://www.whatsapp.com/legal/terms-of-service?lang=pt_br";
const EVOLUTION_API = "https://raw.githubusercontent.com/evolution-foundation/evolution-api/main/README.md";
const KLAVIYO_VERIFICACAO = "https://help.klaviyo.com/hc/en-us/articles/40116148219163";

const CHATBOT_PARA_WHATSAPP: Guia = {
  slug: "chatbot-para-whatsapp",
  rota: "/guias/chatbot-para-whatsapp",
  titulo: "Chatbot para WhatsApp ou agente de IA: o que muda",
  descricao:
    "Chatbot de menu ou agente de IA no WhatsApp: quando cada um resolve, API oficial ou não oficial, quanto custa por mês e quanto tempo leva para entrar no ar.",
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
      id: "api-oficial-ou-nao-oficial",
      titulo: "API oficial ou não oficial: como o número se liga ao WhatsApp",
      paragrafos: [
        "Para responder sozinho, o agente precisa de uma ponte entre o seu número e o WhatsApp. Existem dois caminhos: a API oficial, oferecida pela Meta, e as conexões não oficiais, que funcionam como um WhatsApp Web ligado ao celular. A Evolution API, ferramenta de código aberto que a V2O5 usa nos dois cases, trabalha dos dois jeitos, e a escolha depende do caso.",
      ],
      tabela: {
        legenda: "Diferenças entre a API oficial da Meta e uma conexão não oficial pelo WhatsApp Web",
        colunas: ["Ponto", "API oficial (Meta)", "Não oficial (WhatsApp Web)"],
        linhas: [
          ["Como liga", "Pela Cloud API, com um portfólio empresarial na Meta", "Lendo o QR code com o celular, como num aparelho conectado"],
          ["Custo das mensagens", "A Meta cobra por mensagem, com as primeiras mil de atendimento grátis no mês", "Sem cobrança por mensagem; entra o custo do servidor que mantém a conexão"],
          ["Mensagens que a empresa inicia", "Por modelos aprovados pela Meta, com botões e listas", "Sem modelos aprovados, e disparo em massa fere os termos do WhatsApp"],
          ["Risco para o número", "Baixo, dentro das regras da Meta", "O número pode ser bloqueado, porque os termos proíbem mensagens automáticas"],
          ["Tempo para ligar", "Dias, por causa da conta e da verificação da empresa", "Minutos, depois que o servidor está no ar"],
          ["Quando faz sentido", "Volume alto, mensagens ativas ou um número que a empresa não pode perder", "Atendimento de entrada em volume baixo, ou um teste antes de migrar"],
        ],
      },
      fechamento: [
        "A conexão não oficial é mais rápida de ligar e não paga mensagem, mas fica fora do que o WhatsApp permite: os termos de serviço proíbem acessar o aplicativo por meios automatizados e enviar mensagens automáticas ou em massa. Na V2O5, ela só entra em atendimento de entrada, sem disparos, e a proposta diz qual das duas vai ser usada e por quê.",
        "Antes de contratar, vale perguntar por qual das duas o número se liga e o que acontece se a conexão cair, de onde saem as respostas e o que o agente faz quando não sabe, como a conversa passa para uma pessoa com o histórico inteiro, onde fica o registro de cada cliente e quem ajusta o roteiro depois da entrega.",
      ],
      fonte:
        "Termos de Serviço do WhatsApp, em vigor desde 04/01/2021; README da Evolution API. Consultados em 04/12/2026.",
    },
    {
      id: "quanto-custa-por-mes",
      titulo: "Quanto custa por mês, além da implantação",
      paragrafos: [
        "Pela API oficial do WhatsApp, a conta de todo mês tem duas partes que não dependem de quem monta o agente: as mensagens, cobradas pela Meta, e o uso da IA, cobrado pelo provedor do modelo. Na conexão não oficial, a mensagem sai da conta e entra o servidor. Os valores abaixo são os publicados por eles.",
      ],
      tabela: {
        legenda: "Custos mensais de um agente de IA no WhatsApp, com valores consultados em 04/12/2026",
        colunas: ["Item", "Quanto custa", "Quem cobra"],
        linhas: [
          ["Respostas às conversas que o cliente começa", "As primeiras 1.000 mensagens do mês são grátis em cada número; a partir da 1.001ª, US$ 0,0068 por mensagem para o Brasil", "Meta"],
          ["Mensagens que a empresa envia por modelo aprovado: lembrete, confirmação, promoção", "Utilidade, US$ 0,0068 por mensagem; marketing tem tabela própria, por país", "Meta"],
          ["Uso da IA", "Cerca de US$ 0,004 por conversa de dez trocas num modelo de baixo custo, ou US$ 3,75 a cada mil conversas", "Provedor do modelo de IA"],
          ["Servidor da conexão não oficial", "O plano mensal da hospedagem, sem custo por mensagem", "Empresa de hospedagem"],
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
      paragrafos: [
        "Um agente que responde bem depende mais da preparação que da tecnologia. Na V2O5, a implantação segue estas etapas, com os prazos típicos de um atendimento de porte pequeno, contados em dias úteis:",
      ],
      tabela: {
        legenda: "Etapas da implantação de um agente de IA no WhatsApp e prazo típico de cada uma",
        colunas: ["Etapa", "O que acontece", "Prazo típico"],
        linhas: [
          ["1. Diagnóstico", "Conversa gratuita de 45 minutos: o que a equipe responde hoje, quantas vezes por dia e em que ponto o cliente desiste", "Uma conversa"],
          ["2. Levantamento", "Você manda as perguntas que mais chegam, preços, horários, regras e, se puder, conversas reais exportadas do WhatsApp", "3 a 5 dias, conforme o material chega"],
          ["3. Conexão do número", "Na API oficial: portfólio empresarial, número com nome de exibição e verificação da empresa. Na não oficial: servidor e leitura do QR code", "Corre junto com as etapas 2 a 4; na oficial, a verificação pode levar até 14 dias"],
          ["4. Base e roteiro", "Escritos no tom da empresa e aprovados por você, com o que o agente não responde e quando chama uma pessoa", "3 a 5 dias"],
          ["5. Teste com a equipe", "O agente roda num número de teste da V2O5 até a equipe aprovar as respostas", "5 a 7 dias"],
          ["6. No ar e primeiros ajustes", "O agente entra no número da empresa, a equipe é treinada e as conversas reais corrigem o roteiro", "1 dia para entrar, ajustes nas 2 semanas seguintes"],
        ],
      },
      fechamento: [
        "Somando as etapas, o agente costuma entrar no ar de três a quatro semanas depois do diagnóstico. O que mais atrasa é o material da segunda etapa e, na API oficial, a verificação da empresa, que pede documentos. Na conta oficial nova, a empresa começa podendo iniciar conversa com até 250 pessoas por dia, e a verificação ajuda a subir esse limite. O prazo fechado vai escrito na proposta.",
      ],
      fonte:
        "Meta, documentação de números e de limites de mensagens da API do WhatsApp, atualizada em 21/05/2026; Klaviyo, central de ajuda sobre a verificação da empresa na Meta, que cita até 14 dias úteis, atualizada em 03/11/2026. Consultadas em 04/12/2026.",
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
        "Costuma levar de três a quatro semanas depois do diagnóstico, se o material do negócio (perguntas, preços e regras) chega no prazo. Na API oficial, a verificação da empresa pela Meta pode levar até 14 dias úteis, mas corre junto com as outras etapas, e o agente só entra no número depois que a equipe aprova as respostas no teste.",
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
    { titulo: "WhatsApp: Termos de Serviço", url: WHATSAPP_TERMOS },
    { titulo: "Evolution API: README do projeto (em inglês)", url: EVOLUTION_API },
    { titulo: "Klaviyo: verificação da empresa na Meta (em inglês)", url: KLAVIYO_VERIFICACAO },
    { titulo: "Case Motors Store: o agente Ney e os números lidos no banco da loja", url: "/cases/motors-store" },
    { titulo: "Case 16ª Vara Cível: a triagem de menu e as contagens do sistema de atendimento", url: "/cases/16-vara-civel" },
  ],
  precosDeTerceiros: [],
  saida: { href: ATENDIMENTO.rota, texto: "Ver o Atendimento com IA" },
  publicadoEm: "2027-01-04",
  atualizadoEm: "2026-12-04",
  rascunho: false,
};

const SITES = ofertaDa("sites");

const CRONOSHARE = "https://www.cronoshare.com.br/quanto-custa/criar-site";
const REGISTRO_BR = "https://registro.br/dominio/";
const HOSTINGER = "https://www.hostinger.com/br/hospedagem-de-sites";
const WORKSPACE = "https://knowledge.workspace.google.com/admin/billing/ai-features-and-pricing-updates-for-google-workspace-business-editions?hl=pt-br";
const STATCOUNTER = "https://gs.statcounter.com/platform-market-share/desktop-mobile-tablet/brazil";
const GOOGLE_VELOCIDADE = "https://www.thinkwithgoogle.com/_qs/documents/2453/64237_mobile-page-speed-new-industry-benchmarks_D2QxHYw.pdf";
const GOOGLE_VITAIS = "https://developers.google.com/search/docs/appearance/core-web-vitals";
const GOOGLE_RASTREIO = "https://developers.google.com/search/docs/advanced/crawling/ask-google-to-recrawl?hl=pt-br";
const PATCHSTACK = "https://patchstack.com/whitepaper/state-of-wordpress-security-in-2026/";
const LETS_ENCRYPT = "https://letsencrypt.org/";
const LGPD = "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm";

/**
 * Reescrito em 04/12/2026, a pedido do Dyones: o guia explica o que existe
 * por trás de um site e o que pesa no custo, sem a tabela de pacotes da V2O5.
 * Os preços da V2O5 ficam na página da saída (`/criacao-de-sites`).
 */
const QUANTO_CUSTA_UM_SITE: Guia = {
  slug: "quanto-custa-criar-um-site",
  rota: "/guias/quanto-custa-criar-um-site",
  titulo: "Quanto custa criar um site em Curitiba: o que entra no preço",
  descricao:
    "Quanto custa criar um site: o que existe por trás de uma página e como integração, código, hospedagem e segurança mudam o preço, mesmo numa landing page.",
  h1: "Quanto custa criar um site em Curitiba",
  palavraChave: "quanto custa criar um site",
  resposta:
    "O preço de um site depende menos da quantidade de páginas e mais do que roda por trás delas: hospedagem, integrações, qualidade do código, segurança e quem cuida do site depois que ele vai ao ar. Por isso duas landing pages com a mesma cara podem ter orçamentos bem diferentes, e a diferença costuma aparecer depois, em página lenta no celular, contato que não chega ou site invadido.",
  secoes: [
    {
      id: "o-que-envolve",
      titulo: "O que existe por trás de um site",
      paragrafos: [
        "Quem visita vê textos, fotos e um botão de WhatsApp. Para isso funcionar todo dia, um site junta várias partes, e cada uma tem custo para montar e para manter:",
      ],
      tabela: {
        legenda: "As partes de um site, o que cada uma faz e onde pesa no custo",
        colunas: ["Parte", "O que faz", "Onde pesa no custo"],
        linhas: [
          ["Domínio", "O endereço, como suaempresa.com.br, apontado para o site e para o e-mail", "Pouco: uma taxa por ano e a configuração inicial"],
          ["Hospedagem", "O servidor que entrega o site a cada visita, do plano compartilhado ao servidor próprio", "Cresce com o número de visitas, com o que o site processa e com a garantia de ficar no ar"],
          ["Código e design", "As páginas montadas para abrir rápido no celular e para serem fáceis de mudar depois", "Template pronto custa menos na entrada; código feito para o negócio custa mais e dá menos retrabalho"],
          ["Conteúdo", "Os textos, as fotos e a lista de páginas pensada a partir do que o cliente procura", "Texto escrito para a busca dá mais trabalho que texto enviado pronto"],
          ["Formulários e medição", "O contato que chega no lugar certo e o registro de onde veio cada cliente", "Cada destino e cada evento medido precisa ser configurado e testado"],
          ["Integrações", "A ligação com agenda, CRM, estoque, pagamento ou WhatsApp", "É a parte que mais varia: depende da documentação e do acesso de cada sistema"],
          ["Segurança e manutenção", "Certificado HTTPS, atualizações, cópias de segurança e alguém de olho se o site cair", "Continua enquanto o site existir"],
        ],
      },
      fechamento: [
        "Quando um orçamento sai muito abaixo dos outros, alguma dessas partes costuma ter ficado de fora. Antes de comparar valores, vale perguntar qual.",
      ],
    },
    {
      id: "complexidade",
      titulo: "Como a complexidade muda o preço, mesmo numa landing page",
      paragrafos: [
        "Uma landing page tem uma página só, e ainda assim o trabalho muda muito conforme o que ela precisa fazer. A tabela mostra os níveis mais comuns, com a faixa que profissionais cobram no Brasil e o prazo típico de cada um:",
      ],
      tabela: {
        legenda: "Níveis de complexidade de um site, faixa de preço no mercado e prazo típico",
        colunas: ["Nível", "O que o site faz", "Faixa no mercado", "Prazo típico"],
        linhas: [
          ["Site simples", "Poucas páginas para apresentar o negócio, com telefone, WhatsApp e texto enviado pelo dono", "R$ 400 a R$ 2.000", "1 a 2 semanas"],
          ["Landing page de captação", "Uma página para uma oferta, com formulário, medição dos anúncios e contato que chega no CRM ou no e-mail certo", "R$ 800 a R$ 2.000", "1 a 2 semanas"],
          ["Site institucional", "Uma página por serviço, com texto escrito a partir das buscas, ligação com o Perfil da Empresa no Google e medição de contatos", "R$ 2.500 a R$ 10.000", "3 a 4 semanas"],
          ["Site integrado", "Puxa ou grava dados em outro sistema: estoque, agenda, catálogo, pagamento ou CRM", "Orçado caso a caso", "6 a 8 semanas"],
        ],
      },
      fechamento: [
        "Em qualquer nível, o que mais empurra o preço é o que acontece depois do clique. Um formulário que só manda e-mail é rápido de montar; um que grava o contato no CRM, avisa o vendedor no WhatsApp e registra de qual anúncio ele veio exige configurar e testar cada passo, e cada sistema tem as suas regras de acesso.",
        "O site da [Motors Store](/cases/motors-store), revenda de seminovos em Curitiba, é um site integrado: o estoque entra sozinho do Revenda Mais, com 148 veículos sincronizados, e o site tem 26 guias publicados.",
        "Os prazos contam a partir do material completo, com logo, fotos, descrição dos serviços e acesso ao domínio, e esse material é o que mais atrasa um site.",
      ],
      fonte:
        "Faixas: guia de preços da Cronoshare, de 30/01/2026, feito com orçamentos enviados por profissionais na plataforma, consultado em 04/12/2026. Prazos: estimativa da V2O5 a partir dos projetos que entrega. Banco de dados da Motors Store, lido em 17/11/2026.",
    },
    {
      id: "qualidade-do-codigo",
      titulo: "Qualidade do código: velocidade, celular e facilidade de mudar",
      paragrafos: [
        "O código é a parte que o cliente não vê e a que mais aparece depois. Em novembro de 2026, 50,24% do acesso à internet no Brasil veio do celular, e num estudo do Google a chance de quem visita pelo celular ir embora sobe 113% quando a página passa de um para sete segundos para carregar.",
        "O Google mede essa experiência com três números, as Core Web Vitals, e recomenda estes limites:",
      ],
      lista: {
        numerada: false,
        itens: [
          "Carregamento (LCP): o maior conteúdo da página aparece em até 2,5 segundos.",
          "Resposta (INP): a página reage a um toque em menos de 200 milissegundos.",
          "Estabilidade (CLS): os elementos não pulam de lugar enquanto a página carrega, com nota abaixo de 0,1.",
        ],
      },
      fechamento: [
        "Chegar nesses números pede imagens no tamanho certo, pouco código de terceiros e uma hospedagem que responda rápido, e isso leva tempo de desenvolvimento. Código organizado também barateia o futuro: trocar um preço, criar uma página ou ligar um sistema novo fica mais rápido quando quem pega o projeto entende o que encontrou.",
      ],
      fonte:
        "StatCounter, Brasil, novembro de 2026; Google e SOASTA, estudo de velocidade no celular de fevereiro de 2017; Google Search Central, página sobre Core Web Vitals, atualizada em 10/12/2025. Consultados em 04/12/2026.",
    },
    {
      id: "seguranca",
      titulo: "Segurança: o que protege o site e os dados dos clientes",
      paragrafos: [
        "Site pequeno também corre risco, porque as falhas mais comuns estão em peças que milhares de sites usam. No ecossistema do WordPress, a Patchstack registrou 11.334 falhas novas em 2025, 91% delas em plugins, e 46% ainda não tinham correção quando foram divulgadas.",
        "Por isso a segurança aparece no orçamento em quatro frentes:",
      ],
      lista: {
        numerada: false,
        itens: [
          "Certificado HTTPS: é o cadeado do navegador. Existe de graça, como o do Let's Encrypt, e precisa estar ativo e renovando sozinho.",
          "Menos peças de terceiros: cada plugin ou script a mais é uma porta a mais para manter atualizada.",
          "Atualizações e cópias de segurança: alguém precisa aplicar as correções e guardar uma cópia que dê para restaurar.",
          "Dados dos formulários: nome, telefone e e-mail de clientes são dados pessoais, e a LGPD pede medidas de segurança para protegê-los e informação clara sobre o uso que se faz deles.",
        ],
      },
      fechamento: [
        "Site sem manutenção fica mais exposto a cada mês, porque as falhas novas são divulgadas e as correções não se aplicam sozinhas.",
      ],
      fonte:
        "Patchstack, State of WordPress Security in 2026, atualizado em 25/02/2026, e página do Let's Encrypt, consultados em 04/12/2026; Lei 13.709/2018 (LGPD), artigos 9 e 46.",
    },
    {
      id: "custos-depois-do-ar",
      titulo: "Os custos de todo ano e de todo mês",
      paragrafos: [
        "O preço da criação paga o projeto. Depois que o site vai ao ar, alguns custos se repetem, e vale somá-los antes de comparar orçamentos:",
      ],
      tabela: {
        legenda: "Custos recorrentes de um site, com valores consultados em 04/12/2026",
        colunas: ["Item", "Quanto custa", "Quem cobra"],
        linhas: [
          ["Domínio .com.br", "R$ 40 por ano", "Registro.br, no CNPJ da sua empresa"],
          ["Hospedagem compartilhada", "R$ 5,99/mês na promoção com 48 meses pagos adiantado, renovando a R$ 23,99/mês", "Hostinger, plano de entrada"],
          ["Certificado HTTPS", "Gratuito", "Let's Encrypt, que muitas hospedagens já instalam"],
          ["E-mail com o nome da empresa", "R$ 40,90 por usuário/mês no plano anual, ou R$ 49 no plano flexível", "Google Workspace, plano Business Starter"],
          ["Manutenção técnica", "Por hora ou por mensalidade, conforme o fornecedor e o tamanho do site", "Quem desenvolveu o site ou outro profissional"],
        ],
      },
      fechamento: [
        "Promoção de hospedagem costuma pedir o pagamento de vários anos adiantado, então compare pelo valor da renovação. Site integrado ou com muitas visitas pode precisar de um servidor próprio, que custa mais e também precisa de alguém cuidando.",
        "E confira se o domínio fica registrado no CNPJ da sua empresa: quem tem o domínio controla o endereço do site e do e-mail.",
      ],
      fonte: "Páginas de preço do Registro.br, da Hostinger e do Google Workspace, consultadas em 04/12/2026. Preço de hospedagem em promoção muda com frequência.",
    },
    {
      id: "antes-de-fechar",
      titulo: "O que perguntar antes de fechar",
      paragrafos: ["Seis perguntas mostram o que um orçamento cobre de verdade:"],
      lista: {
        numerada: true,
        itens: [
          "O domínio e o código ficam no nome da minha empresa?",
          "Quem escreve os textos, e quantas páginas entram?",
          "Onde o site fica hospedado, e quanto custa a renovação?",
          "O site é testado no celular e atende as Core Web Vitals antes de ir ao ar?",
          "Quem cuida das atualizações e das cópias de segurança depois da entrega?",
          "Se eu quiser trocar de fornecedor, recebo o código, os dados e os acessos?",
        ],
      },
      fechamento: [
        "Se você quer saber qual nível cabe no seu negócio, o [diagnóstico](/diagnostico) da V2O5 é gratuito, leva 45 minutos e termina com a recomendação por escrito.",
      ],
    },
  ],
  perguntas: [
    {
      pergunta: "Quanto custa uma landing page?",
      resposta:
        "Feita por profissional, uma landing page custa de R$ 800 a R$ 2.000 no Brasil, pelo guia de preços da Cronoshare de janeiro de 2026. O valor sobe quando a página grava o contato no CRM, mede os anúncios e precisa abrir rápido no celular.",
    },
    {
      pergunta: "Quanto custa manter um site por mês?",
      resposta:
        "O domínio .com.br custa R$ 40 por ano no Registro.br, e a hospedagem de entrada renova na faixa de R$ 23,99 por mês. A manutenção técnica, com atualizações e cópias de segurança, vem à parte e muda conforme o fornecedor e o tamanho do site.",
    },
    {
      pergunta: "Quanto tempo leva para criar um site?",
      resposta:
        "Uma landing page costuma levar de uma a duas semanas, um site institucional de três a quatro e um site integrado de seis a oito, contados a partir do material completo. Depois da publicação, o Google pode levar de alguns dias a algumas semanas para rastrear as páginas novas.",
    },
    {
      pergunta: "Por que um site barato pode sair caro?",
      resposta:
        "O que fica de fora de um orçamento baixo costuma aparecer depois: página lenta no celular, contato que não chega, plugin sem atualização ou site que precisa ser refeito para ganhar uma integração. Compare orçamentos pelo que cada um entrega em hospedagem, código, segurança e manutenção, além do número de páginas.",
    },
    {
      pergunta: "O site fica no meu nome?",
      resposta:
        "Deveria: com o domínio no CNPJ da sua empresa e o código entregue a você, dá para trocar de fornecedor sem perder o site. Na V2O5, os dois ficam no nome da sua empresa, com o projeto pago.",
    },
  ],
  fontes: [
    { titulo: "Cronoshare: quanto custa criar um site (guia de preços de 30/01/2026)", url: CRONOSHARE },
    { titulo: "Google Search Central: Core Web Vitals e os resultados da busca (em inglês)", url: GOOGLE_VITAIS },
    { titulo: "Patchstack: State of WordPress Security in 2026 (em inglês)", url: PATCHSTACK },
    { titulo: "Let's Encrypt: certificados HTTPS gratuitos (em inglês)", url: LETS_ENCRYPT },
    { titulo: "Lei Geral de Proteção de Dados (Lei 13.709/2018)", url: LGPD },
    { titulo: "Registro.br: preço do domínio .br", url: REGISTRO_BR },
    { titulo: "Hostinger: planos de hospedagem de sites", url: HOSTINGER },
    { titulo: "Google Workspace: preços das edições Business no Brasil", url: WORKSPACE },
    { titulo: "Google Search Central: pedir ao Google para rastrear novamente", url: GOOGLE_RASTREIO },
    { titulo: "StatCounter: acesso por celular, computador e tablet no Brasil (em inglês)", url: STATCOUNTER },
    { titulo: "Google e SOASTA: velocidade de página no celular, 2017 (em inglês)", url: GOOGLE_VELOCIDADE },
    { titulo: "Case Motors Store: o site de estoque e os números lidos no banco da loja", url: "/cases/motors-store" },
    { titulo: "Sites & Integrações: os pacotes da V2O5 e o que fica de fora", url: "/criacao-de-sites" },
  ],
  precosDeTerceiros: [
    { valor: "R$ 400", deQuem: "Cronoshare, piso de site simples", url: CRONOSHARE },
    { valor: "R$ 2.000", deQuem: "Cronoshare, teto de site simples e de landing page", url: CRONOSHARE },
    { valor: "R$ 800", deQuem: "Cronoshare, piso de landing page", url: CRONOSHARE },
    { valor: "R$ 2.500", deQuem: "Cronoshare, piso de site completo", url: CRONOSHARE },
    { valor: "R$ 10.000", deQuem: "Cronoshare, teto de site completo", url: CRONOSHARE },
    { valor: "R$ 40", deQuem: "Registro.br, domínio .br por ano", url: REGISTRO_BR },
    { valor: "R$ 5,99", deQuem: "Hostinger, plano Single em promoção de 48 meses", url: HOSTINGER },
    { valor: "R$ 23,99", deQuem: "Hostinger, renovação do plano Single", url: HOSTINGER },
    { valor: "R$ 40,90", deQuem: "Google Workspace Business Starter, plano anual", url: WORKSPACE },
    { valor: "R$ 49", deQuem: "Google Workspace Business Starter, plano flexível", url: WORKSPACE },
  ],
  saida: { href: SITES.rota, texto: "Ver Sites & Integrações" },
  publicadoEm: "2027-01-04",
  atualizadoEm: "2026-12-04",
  rascunho: false,
};

const PRESENCA = ofertaDa("presenca");

const GOOGLE_CLASSIFICACAO = "https://support.google.com/business/answer/7091?hl=pt-BR";
const GOOGLE_INSCRICAO = "https://support.google.com/business/answer/10514137?hl=pt-BR";
const GOOGLE_VERIFICACAO = "https://support.google.com/business/answer/7107242?hl=pt-BR";
const GOOGLE_CATEGORIA = "https://support.google.com/business/answer/7249669?hl=pt-BR";
const GOOGLE_DIRETRIZES = "https://support.google.com/business/answer/3038177?hl=pt-BR";
const GOOGLE_AREA_DE_COBERTURA = "https://support.google.com/business/answer/9157481?hl=pt-BR";
const GOOGLE_SERVICOS = "https://support.google.com/business/answer/9455399?hl=pt-BR";
const GOOGLE_PROTECAO = "https://support.google.com/business/answer/14509283?hl=pt-BR";
const BRIGHTLOCAL_AVALIACOES = "https://www.brightlocal.com/research/local-consumer-review-survey/";

/**
 * Guia 3 da pauta (04/12/2026): como aparecer no Google Maps. Tudo o que o
 * Google faz ou exige vem da Central de Ajuda do Perfil da Empresa, lida em
 * 04/12/2026. Sem número medido de cliente, o exemplo é marcado como ilustrativo.
 */
const COMO_APARECER_NO_GOOGLE_MAPS: Guia = {
  slug: "como-aparecer-no-google-maps",
  rota: "/guias/como-aparecer-no-google-maps",
  titulo: "Como aparecer no Google Maps em Curitiba",
  descricao:
    "Como aparecer no Google Maps: criar e verificar o Perfil da Empresa, escolher a categoria certa e entender o que faz o Google mostrar o seu negócio no mapa.",
  h1: "Como aparecer no Google Maps em Curitiba",
  palavraChave: "como aparecer no google maps",
  resposta:
    "Para aparecer no Google Maps, o negócio precisa de um Perfil da Empresa no Google criado, verificado e com as informações completas, e isso é gratuito. Depois disso, a posição no mapa depende de três critérios que o próprio Google declara: o quanto o perfil combina com a busca, a distância de quem procura e o quanto a empresa é conhecida, o que inclui as avaliações.",
  secoes: [
    {
      id: "como-o-google-escolhe",
      titulo: "Como o Google decide quem aparece no mapa",
      paragrafos: [
        "Quem busca \"eletricista\" ou \"pizzaria perto de mim\" vê primeiro um mapa com algumas empresas e só depois a lista de sites. A Central de Ajuda do Google explica que esse resultado local se baseia principalmente em três critérios, e diz também que não há como pedir ou pagar por uma posição melhor nele.",
      ],
      tabela: {
        legenda: "Os três critérios do resultado local no Google e o que o dono do negócio controla em cada um",
        colunas: ["Critério", "O que o Google olha", "O que você controla"],
        linhas: [
          ["Relevância", "Se o perfil combina com o que a pessoa buscou", "Categoria certa, serviços listados e informações completas e corretas"],
          ["Distância", "Quão perto a empresa está de quem busca ou do lugar citado na busca", "Endereço exato, ou as regiões atendidas bem definidas"],
          ["Destaque", "O quanto a empresa é conhecida, contando avaliações, notas e links de outros sites para ela", "Avaliações recentes, respostas a cada uma e sites que falam do negócio"],
        ],
      },
      fechamento: [
        "A distância você não muda, mas os outros dois critérios dependem quase só do cuidado com o perfil. O Google também diz que empresa verificada tem mais chance de aparecer e que as categorias escolhidas afetam a classificação.",
      ],
      fonte: "Central de Ajuda do Perfil da Empresa no Google: dicas para melhorar a classificação local e gerenciar a categoria, lidas em 04/12/2026.",
    },
    {
      id: "criar-e-verificar",
      titulo: "Passo a passo: criar e verificar o Perfil da Empresa",
      paragrafos: [
        "O Perfil da Empresa é o antigo Google Meu Negócio. Montar e verificar é gratuito e leva sete passos:",
      ],
      lista: {
        numerada: true,
        itens: [
          "Procure o nome do negócio no Google e no Maps antes de criar. Se o perfil já existir, peça a propriedade a quem gerencia, porque o Google pode suspender a conta que mantém mais de um perfil para a mesma empresa na mesma região.",
          "Entre com uma conta do Google que fique com a empresa, e dê acesso aos outros pelo próprio perfil, cada um no seu papel, para não depender da conta pessoal de quem pode sair.",
          "Escreva o nome real do negócio, do jeito que aparece na fachada, nas notas e nas redes. As diretrizes proíbem incluir slogan, serviço, bairro, telefone ou horário no nome.",
          "Escolha a categoria principal mais específica da lista, como \"Salão de manicure\" em vez de \"Salão\". Mudar a categoria depois pode pedir uma nova verificação.",
          "Diga se o cliente vai até um endereço seu. Se não vai, deixe o endereço oculto e informe as regiões que você atende, como mostra a próxima seção.",
          "Preencha telefone, site, horário de funcionamento, horários especiais de feriado, serviços, fotos e vídeos.",
          "Faça a verificação. O Google escolhe o método conforme o negócio e a região: vídeo, ligação ou SMS, e-mail ou cartão pelo correio.",
        ],
      },
      fechamento: [
        "A análise da verificação leva até cinco dias úteis, e em casos raros mais tempo. Pelo correio, a maioria dos códigos chega em até 14 dias e vale por 30. Não peça um código novo enquanto espera, porque ele anula o anterior, e não mude nome, endereço ou categoria nesse meio tempo.",
        "Na verificação por vídeo, é preciso estar no local, em horário de funcionamento, e mostrar onde fica o negócio, os equipamentos e algo que prove que você o administra, como a chave ou o caixa.",
      ],
      fonte:
        "Central de Ajuda do Perfil da Empresa no Google: inscrição, verificação, categoria e diretrizes para representar a empresa, lidas em 04/12/2026.",
    },
    {
      id: "sem-endereco",
      titulo: "Sem loja aberta ao público também dá para aparecer",
      paragrafos: [
        "Quem atende na casa do cliente, faz entrega ou vende pelo WhatsApp entra no Google como empresa de serviço local. As diretrizes pedem que esse negócio não mostre o endereço, e o exemplo da própria ajuda é o encanador que administra a empresa de casa. No lugar do endereço, o perfil mostra as regiões atendidas.",
        "As regiões são cidades, CEPs ou outras áreas escolhidas numa lista, até 20, e a área toda não deve passar de duas horas de carro a partir de onde o negócio fica. Caixa postal e escritório virtual não servem como endereço.",
        "Um exemplo ilustrativo: uma eletricista que trabalha de casa, no Bacacheri, oculta o endereço e marca Curitiba, Colombo e Pinhais. Sem endereço à mostra, o que ela controla está nos outros dois critérios: a categoria \"Eletricista\", os serviços listados e as avaliações de quem já atendeu.",
      ],
      fonte: "Central de Ajuda do Perfil da Empresa no Google: diretrizes para representar a empresa e áreas de cobertura, lidas em 04/12/2026.",
    },
    {
      id: "avaliacoes",
      titulo: "Avaliações e respostas: o que pesa para quem escolhe",
      paragrafos: [
        "O Google conta as avaliações e as notas no critério de destaque, e quem compara empresas lê o que os clientes contaram. Na pesquisa de consumo local da BrightLocal de 2026, feita com consumidores dos Estados Unidos, 97% disseram ler avaliações de empresas locais, 74% consideram só as dos últimos três meses e 89% esperam que o dono responda.",
        "Para a avaliação chegar sem forçar a barra:",
      ],
      lista: {
        numerada: false,
        itens: [
          "Peça logo depois de um atendimento que deu certo, com o link direto para avaliar, enquanto a experiência está fresca.",
          "Responda todas, as boas e as ruins, falando do caso de cada cliente. Na mesma pesquisa, metade dos consumidores disse desconfiar de resposta genérica.",
          "Nunca compre avaliação nem peça para amigos avaliarem sem terem sido clientes. O Google remove engajamento falso e pode restringir o perfil.",
        ],
      },
      fonte: "BrightLocal, Local Consumer Review Survey 2026, publicada em 11/02/2026 e lida em 04/12/2026; Central de Ajuda do Perfil da Empresa no Google, lida em 04/12/2026.",
    },
    {
      id: "manter-atualizado",
      titulo: "Depois de verificado: manter o perfil vivo",
      paragrafos: [
        "O Google afirma que empresa com informação completa e precisa tem mais chance de aparecer na busca local. Na prática, o perfil é uma vitrine que precisa de manutenção, e quatro cuidados fazem a maior diferença:",
      ],
      lista: {
        numerada: false,
        itens: [
          "Horário certo o ano todo, com os horários especiais de feriado e de fim de ano lançados antes da data, para ninguém dar com a porta fechada.",
          "Atributos que o cliente usa para decidir, como estacionamento, acessibilidade ou Wi-Fi, marcados na lista do próprio Google.",
          "Fotos e vídeos reais da fachada, do ambiente, da equipe e do trabalho entregue, trocados quando algo muda.",
          "Serviços listados com o nome que o cliente usa na busca. O Google diz que, quando alguém procura um serviço que você oferece, ele pode aparecer em destaque no perfil.",
        ],
      },
      fechamento: [
        "Cada mudança grande, como trocar de endereço ou de categoria, pode passar por nova análise do Google, então vale fazer uma por vez e conferir se entrou.",
      ],
      fonte: "Central de Ajuda do Perfil da Empresa no Google: classificação local, serviços e categoria, lidas em 04/12/2026.",
    },
    {
      id: "sozinho-ou-com-ajuda",
      titulo: "O que dá para fazer sozinho e quando chamar alguém",
      paragrafos: [
        "Criar, verificar e preencher o perfil dá para fazer sozinho, sem pagar nada ao Google. Desconfie de quem liga cobrando para manter ou verificar o perfil: o Google diz que nunca pede pagamento por isso nem pede código por telefone.",
        "Vale chamar alguém quando o perfil foi criado por outra pessoa e ninguém tem o acesso, quando a verificação falha de novo, quando o perfil é suspenso ou quando ele está certo e mesmo assim não aparece no bairro. Nesses casos o trabalho passa pela categoria, pelos serviços, pelas avaliações e pelos sites que falam do negócio, e a [Presença Digital Local](/presenca-digital-local) cuida disso junto com o site e as redes.",
        "Se quiser saber antes onde o seu perfil perde cliente, o [diagnóstico gratuito](/diagnostico) mostra o que corrigir primeiro.",
      ],
      fonte: "Central de Ajuda do Perfil da Empresa no Google: proteger o perfil, lida em 04/12/2026.",
    },
  ],
  perguntas: [
    {
      pergunta: "Quanto custa aparecer no Google Maps?",
      resposta:
        "O Perfil da Empresa no Google é gratuito, e o Google diz que não dá para pagar por uma posição melhor no resultado local. O custo que pode existir é o de anúncio pago e o do tempo de quem cuida do perfil.",
    },
    {
      pergunta: "Quanto tempo leva para o perfil ser verificado?",
      resposta:
        "A análise leva até cinco dias úteis, segundo o Google, e em casos raros mais tempo. Se o método for o cartão pelo correio, a maioria dos códigos chega em até 14 dias e vale por 30.",
    },
    {
      pergunta: "Posso aparecer no Maps sem endereço comercial?",
      resposta:
        "Pode. Quem atende na casa do cliente oculta o endereço e informa até 20 regiões atendidas, numa área de até duas horas de carro. Caixa postal e escritório virtual não servem como endereço.",
    },
    {
      pergunta: "Colocar o bairro ou o serviço no nome da empresa ajuda?",
      resposta:
        "As diretrizes do Google proíbem incluir serviço, local, telefone ou slogan no nome, que deve ser o nome real do negócio. O bairro entra nas regiões atendidas e o serviço entra na categoria e na lista de serviços.",
    },
  ],
  fontes: [
    { titulo: "Google, Dicas para melhorar sua classificação local no Google, lida em 04/12/2026", url: GOOGLE_CLASSIFICACAO },
    { titulo: "Google, Fazer a inscrição no Perfil da Empresa, lida em 04/12/2026", url: GOOGLE_INSCRICAO },
    { titulo: "Google, Verificar sua empresa no Google, lida em 04/12/2026", url: GOOGLE_VERIFICACAO },
    { titulo: "Google, Gerenciar sua categoria de negócios, lida em 04/12/2026", url: GOOGLE_CATEGORIA },
    { titulo: "Google, Diretrizes para representar sua empresa no Google, lida em 04/12/2026", url: GOOGLE_DIRETRIZES },
    { titulo: "Google, Gerenciar as áreas de cobertura, lida em 04/12/2026", url: GOOGLE_AREA_DE_COBERTURA },
    { titulo: "Google, Gerenciar seus serviços no Perfil da Empresa, lida em 04/12/2026", url: GOOGLE_SERVICOS },
    { titulo: "Google, Ajude a proteger seu Perfil da Empresa no Google, lida em 04/12/2026", url: GOOGLE_PROTECAO },
    { titulo: "BrightLocal, Local Consumer Review Survey 2026, publicada em 11/02/2026, lida em 04/12/2026", url: BRIGHTLOCAL_AVALIACOES },
  ],
  precosDeTerceiros: [],
  saida: { href: PRESENCA.rota, texto: "Ver Presença Digital Local" },
  publicadoEm: "2027-01-04",
  atualizadoEm: "2026-12-04",
  rascunho: false,
};

const GOOGLE_PEDIR_AVALIACOES = "https://support.google.com/business/answer/16816815?hl=pt-BR";
const GOOGLE_DICAS_AVALIACOES = "https://support.google.com/business/answer/3474122?hl=pt-BR";
const GOOGLE_POLITICA_CONTRIBUICOES = "https://support.google.com/contributionpolicy/answer/7400114?hl=pt-BR";
const GOOGLE_RESTRICOES_AVALIACOES = "https://support.google.com/business/answer/14114287?hl=pt-BR";
const GOOGLE_RESPONDER_AVALIACOES = "https://support.google.com/business/answer/3474050?hl=pt-BR";
const GOOGLE_DENUNCIAR_AVALIACAO = "https://support.google.com/business/answer/4596773?hl=pt-BR";
const DECISAO_LOCAL = "https://mercadoeconsumo.com.br/26/03/2025/noticias-varejo/reclame-aqui-96-dos-consumidores-leem-avaliacoes-no-google-antes-de-comprar/";

/**
 * Guia 5 da pauta (15/12/2026): como pedir avaliação no Google. O que o Google
 * permite, proíbe e faz vem da Central de Ajuda do Perfil da Empresa e da
 * política de contribuições do Maps, lidas em 15/12/2026. Os números do Brasil
 * são do levantamento Decisão Local 2025 (Reclame AQUI com a Harmo), como a
 * Mercado&Consumo publicou; os dos Estados Unidos, da BrightLocal. Sem número
 * medido de cliente, o exemplo é marcado como ilustrativo.
 */
const COMO_PEDIR_AVALIACAO_NO_GOOGLE: Guia = {
  slug: "como-pedir-avaliacao-no-google",
  rota: "/guias/como-pedir-avaliacao-no-google",
  titulo: "Como pedir avaliação no Google para seus clientes",
  descricao:
    "Como pedir avaliação no Google: gerar o link e o QR code, a hora e a mensagem certas para pedir, o que o Google proíbe e como responder cada avaliação.",
  h1: "Como pedir avaliação no Google para seus clientes",
  palavraChave: "como pedir avaliação no google",
  resposta:
    "Para pedir avaliação no Google, gere o link ou o QR code de avaliação no seu Perfil da Empresa e mande para todo cliente atendido, logo depois do atendimento, com uma mensagem curta e pessoal. O Google permite pedir, mas proíbe oferecer desconto ou brinde em troca, pedir só para quem gostou e pressionar o cliente no balcão.",
  secoes: [
    {
      id: "por-que-pedir",
      titulo: "Por que vale pedir avaliação",
      paragrafos: [
        "Quem procura uma loja, um restaurante ou um prestador de serviço no Google compara as notas antes de ligar. No levantamento Decisão Local 2025, do Reclame AQUI com a Harmo, 96% dos 1.591 entrevistados disseram ler as avaliações de outros consumidores antes de escolher uma loja física, e nove em cada dez descartam empresa com nota abaixo de 4.",
        "A quantidade também conta. Na pesquisa de consumo local da BrightLocal de 2026, feita com consumidores dos Estados Unidos, 47% disseram não usar empresa com menos de 20 avaliações e 74% consideram só as dos últimos três meses. Ou seja, não basta ter juntado avaliações um dia: elas precisam continuar chegando.",
        "A boa notícia é que pedir funciona. Na mesma pesquisa, 78% receberam pedido de avaliação de alguma empresa no último ano e 65% avaliaram depois de receber o pedido. O cliente satisfeito costuma avaliar quando alguém lembra e facilita, e o Google ainda conta as avaliações e as notas entre os critérios que decidem quem aparece primeiro no mapa.",
      ],
      fonte:
        "Mercado&Consumo, sobre o levantamento Decisão Local 2025 do Reclame AQUI com a Harmo, publicada em 26/03/2025; BrightLocal, Local Consumer Review Survey 2026; Central de Ajuda do Perfil da Empresa no Google, classificação local; todas lidas em 15/12/2026.",
    },
    {
      id: "link-e-qr-code",
      titulo: "Passo a passo: o link e o QR code de avaliação",
      paragrafos: [
        "O caminho mais curto é mandar o cliente direto para a caixa de avaliação, sem que ele precise procurar a empresa no Google. O link sai do próprio Perfil da Empresa, de graça, em quatro passos:",
      ],
      lista: {
        numerada: true,
        itens: [
          "Entre em business.google.com com a conta que administra o perfil. Ele precisa estar verificado, então, se ainda não estiver, comece pela verificação.",
          "Abra a opção Ler avaliações e toque no ícone de compartilhar, chamado Receba mais avaliações.",
          "Toque no ícone de copiar para levar o link, ou baixe o QR code. O Google avisa que, por enquanto, o QR code só é gerado no navegador do computador, não no celular.",
          "Guarde o link onde você consegue colar rápido, como nas respostas rápidas do WhatsApp Business, na assinatura do e-mail e no fim do comprovante.",
        ],
      },
      fechamento: [
        "O cliente precisa entrar numa Conta do Google para avaliar. A conta pode ser criada com um e-mail que não seja do Gmail, o que vale explicar para quem diz que não tem Google.",
        "O QR code impresso funciona no balcão, na mesa, na nota fiscal e no cartão que vai junto com a entrega. Ponha uma frase curta ao lado, como \"Conte como foi o seu atendimento\", para o cliente saber o que acontece quando apontar a câmera.",
      ],
      fonte: "Central de Ajuda do Perfil da Empresa no Google: pedir avaliações aos clientes e dicas para receber avaliações, lidas em 15/12/2026.",
    },
    {
      id: "quando-e-como-pedir",
      titulo: "Quando e como pedir sem forçar a barra",
      paragrafos: [
        "A melhor hora é logo depois de uma entrega que deu certo, enquanto o cliente ainda lembra do atendimento. Na loja, é a hora de entregar a compra ou o comprovante. No serviço, é quando o trabalho termina e o cliente confere o resultado. Na entrega, é o dia em que o pedido chega.",
        "Um exemplo ilustrativo: uma oficina de bicicletas no Portão manda, pelo WhatsApp, no fim da tarde em que o cliente retira a bike, a mensagem \"Oi, Carla, obrigado por trazer a sua bike. Se puder contar como foi o atendimento, a sua avaliação ajuda muito quem procura uma oficina no bairro: (link). Qualquer problema na bike, é só chamar aqui.\" A mensagem tem o nome da cliente, um motivo verdadeiro, o link pronto e uma porta aberta para reclamar direto com a oficina.",
        "No balcão, o pedido pode ser uma frase do atendente na hora de entregar a compra, como \"Se puder, conte no Google como foi, o QR code está aqui no caixa\", e nada mais. O cliente decide se avalia, quando e o que escreve.",
        "Alguns cuidados fazem diferença na taxa de resposta:",
      ],
      lista: {
        numerada: false,
        itens: [
          "Peça para todos os clientes, do mesmo jeito, e não só para os que pareceram satisfeitos.",
          "Mande uma mensagem só, com um lembrete no máximo, e nunca cobre a avaliação.",
          "Escreva como você fala com o cliente no dia a dia, sem texto de robô e sem pedir \"cinco estrelas\".",
          "Combine com a equipe quem manda o pedido e em que momento, para virar rotina e não depender de lembrar.",
        ],
      },
      fonte: "Central de Ajuda do Perfil da Empresa no Google e política de contribuições do Google Maps, lidas em 15/12/2026.",
    },
    {
      id: "o-que-o-google-proibe",
      titulo: "O que o Google proíbe ao pedir avaliação",
      paragrafos: [
        "A política de contribuições do Google Maps proíbe uma série de práticas comuns no comércio, mesmo quando o dono tem boa intenção. As principais estão na tabela:",
      ],
      tabela: {
        legenda: "O que a política de contribuições do Google Maps proíbe ao pedir avaliação, com exemplos do dia a dia",
        colunas: ["Prática proibida", "Como aparece no dia a dia"],
        linhas: [
          ["Oferecer incentivo", "Desconto, brinde, sorteio ou dinheiro em troca da avaliação"],
          ["Pedir de forma seletiva", "Mandar o link só para quem elogiou, ou desencorajar quem pode reclamar"],
          ["Exigir ou pressionar no local", "Condicionar a entrega à avaliação, ou ficar ao lado do cliente até ele avaliar"],
          ["Pedir conteúdo específico", "Pedir que a avaliação cite o nome de um funcionário"],
          ["Conflito de interesse", "Avaliação de funcionário, ex-funcionário, familiar ou concorrente"],
        ],
      },
      fechamento: [
        "Quando encontra engajamento falso, o Google pode remover as avaliações, impedir que o perfil receba novas por um período, tirar as notas do ar e mostrar aos consumidores um aviso de que avaliações falsas foram removidas. Ele avisa o dono antes de aplicar a restrição, e a empresa pode contestar. Nos casos mais graves, a política prevê desde a suspensão de privilégios até o encerramento da conta.",
        "Comprar avaliação, ou pedir para amigos avaliarem sem nunca terem sido clientes, entra na mesma regra e arrisca justamente o que você quer construir.",
        "O que continua permitido é o básico: pedir a todos os clientes uma avaliação da experiência real, com o link ou o QR code, mandar um lembrete educado e agradecer quem avaliou, seja a nota alta ou baixa. O próprio Google sugere divulgar o link no comprovante, no e-mail e nas mensagens para o cliente.",
      ],
      fonte:
        "Google, política de contribuições do Maps (engajamento falso e conflito de interesses) e restrições a perfis por avaliações falsas, lidas em 15/12/2026.",
    },
    {
      id: "responder-avaliacoes",
      titulo: "Como responder as avaliações, boas e ruins",
      paragrafos: [
        "No levantamento Decisão Local 2025, 76,5% disseram que as respostas das empresas são fundamentais na escolha do lugar de compra. Responder só é possível com o perfil verificado, e o cliente recebe uma notificação quando você responde. A resposta passa por uma análise do Google, que costuma levar até 10 minutos e às vezes chega a 30 dias.",
        "Para a resposta ajudar quem lê depois:",
      ],
      lista: {
        numerada: false,
        itens: [
          "Responda todas, inclusive as que só têm a nota.",
          "Fale do que o cliente contou, com o nome dele, em vez de colar a mesma frase em todas.",
          "Na avaliação ruim, agradeça, reconheça o que deu errado sem discutir, diga o que mudou e ofereça um contato direto para resolver.",
          "Não exponha dado do cliente, como telefone, endereço ou detalhe do pedido.",
        ],
      },
      fechamento: [
        "Um exemplo ilustrativo de resposta a uma avaliação de duas estrelas que reclamou da demora: \"Oi, Marcos, obrigado por contar. A sua bike ficou pronta um dia depois do combinado e você teve que voltar à oficina, o que não devia ter acontecido. Agora avisamos pelo WhatsApp quando o serviço atrasa. Se quiser, me chama no número do perfil que eu resolvo o que ficou pendente.\" Quem lê vê que a oficina ouviu, assumiu o erro e mudou algo.",
        "Discordar de uma avaliação não é motivo para pedir a remoção. O Google só remove a que viola as políticas, como spam ou linguagem ofensiva. A denúncia é feita no próprio perfil, a análise leva vários dias e cada avaliação aceita uma contestação só.",
      ],
      fonte:
        "Central de Ajuda do Perfil da Empresa no Google: ler e responder avaliações e denunciar avaliações, lidas em 15/12/2026; Mercado&Consumo, publicada em 26/03/2025 e lida em 15/12/2026.",
    },
    {
      id: "sozinho-ou-com-ajuda",
      titulo: "O que dá para fazer sozinho e quando chamar alguém",
      paragrafos: [
        "Gerar o link, imprimir o QR code, pedir e responder dá para fazer sozinho, sem pagar nada ao Google. O que costuma faltar é a rotina: o pedido sai na primeira semana e some na terceira, e as avaliações param de chegar.",
        "Vale chamar alguém quando o perfil ainda não está verificado, quando chegou uma onda de avaliações ruins ou suspeitas, quando o perfil recebeu restrição do Google ou quando você quer que o pedido saia sozinho depois de cada atendimento, pelo WhatsApp ou pelo sistema de vendas. A [Presença Digital Local](/presenca-digital-local) cuida disso junto com o perfil no Google, o site e as redes.",
        "Se quiser saber antes onde o seu perfil perde cliente, o [diagnóstico gratuito](/diagnostico) mostra o que corrigir primeiro.",
      ],
    },
  ],
  perguntas: [
    {
      pergunta: "Posso dar desconto para o cliente que avaliar?",
      resposta:
        "Não. A política do Google proíbe oferecer pagamento, desconto, brinde ou produto em troca de avaliação, e o Google pode remover as avaliações e restringir o perfil. Pedir a avaliação, sem nada em troca, é permitido.",
    },
    {
      pergunta: "O cliente precisa ter Gmail para avaliar?",
      resposta:
        "Precisa de uma Conta do Google, mas ela pode ser criada com um e-mail que não seja do Gmail. Com o link ou o QR code do perfil, ele cai direto na caixa de avaliação.",
    },
    {
      pergunta: "Posso pedir avaliação só para os clientes satisfeitos?",
      resposta:
        "Não. O Google proíbe pedir avaliações positivas de forma seletiva e desencorajar as negativas. O certo é pedir para todos os clientes, do mesmo jeito.",
    },
    {
      pergunta: "Dá para apagar uma avaliação negativa?",
      resposta:
        "Só o Google remove avaliação, e apenas a que viola as políticas, como spam ou ofensa. Discordar não basta, e a melhor saída é responder com calma e oferecer um contato para resolver.",
    },
  ],
  fontes: [
    { titulo: "Google, Pedir avaliações aos clientes, lida em 15/12/2026", url: GOOGLE_PEDIR_AVALIACOES },
    { titulo: "Google, Dicas para receber avaliações, lida em 15/12/2026", url: GOOGLE_DICAS_AVALIACOES },
    { titulo: "Google, Política de contribuições do Maps: conteúdo proibido e restrito, lida em 15/12/2026", url: GOOGLE_POLITICA_CONTRIBUICOES },
    { titulo: "Google, Restrições a perfis por avaliações falsas, lida em 15/12/2026", url: GOOGLE_RESTRICOES_AVALIACOES },
    { titulo: "Google, Ler e responder avaliações, lida em 15/12/2026", url: GOOGLE_RESPONDER_AVALIACOES },
    { titulo: "Google, Denunciar avaliações inadequadas, lida em 15/12/2026", url: GOOGLE_DENUNCIAR_AVALIACAO },
    { titulo: "Mercado&Consumo, Reclame Aqui: 96% dos consumidores leem avaliações no Google antes de comprar, publicada em 26/03/2025, lida em 15/12/2026", url: DECISAO_LOCAL },
    { titulo: "BrightLocal, Local Consumer Review Survey 2026, publicada em 11/02/2026, lida em 15/12/2026", url: BRIGHTLOCAL_AVALIACOES },
    { titulo: "Google, Dicas para melhorar sua classificação local no Google, lida em 15/12/2026", url: GOOGLE_CLASSIFICACAO },
  ],
  precosDeTerceiros: [],
  saida: { href: PRESENCA.rota, texto: "Ver Presença Digital Local" },
  publicadoEm: "2027-01-04",
  atualizadoEm: "2026-12-15",
  rascunho: false,
};

const HBR_LEADS = "https://www.researchgate.net/publication/298137032_The_short_life_of_online_sales_leads";
const ELIFE_URGENCIA = "https://www.mobiletime.com.br/noticias/15/12/2023/whatsapp-e-o-canal-preferido-do-brasileiro-para-resolver-urgencias-com-empresas/";
const SEBRAE_PULSO = "https://agenciasebrae.com.br/dados/whatsapp-se-consolida-nas-vendas-on-line-enquanto-facebook-e-lojas-proprias-perdem-folego/";

/**
 * Guia 4 da pauta (15/12/2026): tempo de resposta no WhatsApp. O exemplo real
 * é o do Ney, da Motors Store (números iguais aos do case); a conta do custo
 * de demorar é marcada como ilustrativa. As pesquisas foram lidas em 15/12/2026;
 * o estudo da HBR é dos Estados Unidos, de 2011, e mede leads de formulário.
 */
const TEMPO_DE_RESPOSTA_NO_WHATSAPP: Guia = {
  slug: "tempo-de-resposta-no-whatsapp",
  rota: "/guias/tempo-de-resposta-no-whatsapp",
  titulo: "Tempo de resposta no WhatsApp: como medir e reduzir",
  descricao:
    "Tempo de resposta no WhatsApp: como medir sem sistema, quanto a demora custa em vendas e como responder mais rápido com o WhatsApp Business ou com IA.",
  h1: "Tempo de resposta no WhatsApp: como medir e reduzir",
  palavraChave: "tempo de resposta whatsapp",
  resposta:
    "Tempo de resposta no WhatsApp é o intervalo entre a mensagem do cliente e a primeira resposta de verdade da empresa, e o aplicativo não mostra esse número pronto: dá para medir anotando a hora das duas mensagens numa amostra de conversas. Vale medir porque o cliente tem pressa, já que 60% dos brasileiros esperam resposta em até uma hora no WhatsApp, segundo pesquisa da eLife, e quem demora corre o risco de perder o cliente para quem respondeu antes.",
  secoes: [
    {
      id: "por-que-pesa",
      titulo: "Por que o tempo de resposta pesa na venda",
      paragrafos: [
        "Para o pequeno negócio, o WhatsApp virou o balcão principal. Na 12ª Pesquisa Pulso dos Pequenos Negócios do Sebrae, de 2026, 82% dos empreendedores disseram que ele é o principal canal de comunicação e venda. Do outro lado, numa pesquisa da Opinion Box de julho de 2026, 77% dos usuários disseram já se comunicar com marcas pelo aplicativo.",
        "E o cliente tem pressa. Numa pesquisa da eLife com 1.006 brasileiros, divulgada em dezembro de 2023, 54% disseram querer atendimento em até uma hora quando procuram uma empresa, e no WhatsApp esse número sobe para 60%.",
        "O estudo mais citado sobre o assunto é da Harvard Business Review, de 2011, com empresas dos Estados Unidos e pedidos feitos por formulário na internet. Os autores auditaram 2.241 empresas: só 37% responderam em até uma hora, 24% levaram mais de um dia e 23% nunca responderam. Numa base de 1,25 milhão de contatos, quem respondeu em até uma hora teve quase sete vezes mais chance de ter uma conversa útil com quem decide do que quem esperou uma hora a mais, e mais de 60 vezes mais chance do que quem esperou um dia.",
      ],
      fechamento: [
        "O estudo mede conversa útil, não venda fechada, e o canal era outro. Mesmo assim, a direção é a mesma que qualquer vendedor conhece: quem pergunta preço no WhatsApp costuma perguntar para três ou quatro lojas, e a primeira que responde bem sai na frente.",
      ],
      fonte:
        "Sebrae, Pesquisa Pulso dos Pequenos Negócios, 12ª edição, publicada em 16/04/2026; Opinion Box, pesquisa WhatsApp no Brasil 2026, publicada em 05/10/2026; Mobile Time, sobre a pesquisa da eLife, publicada em 15/12/2023; Oldroyd, McElheran e Elkington, Harvard Business Review, março de 2011; todas lidas em 15/12/2026.",
    },
    {
      id: "como-medir",
      titulo: "Como medir o tempo de resposta sem sistema",
      paragrafos: [
        "O WhatsApp Business não mostra o tempo de resposta da empresa. Dá para medir à mão em menos de uma hora, uma vez por mês, em cinco passos:",
      ],
      lista: {
        numerada: true,
        itens: [
          "Escolha uma semana normal, sem feriado, e separe as conversas novas que chegaram nela, de clientes que ainda não estavam falando com você. Se forem muitas, pegue de 20 a 30.",
          "Para cada uma, anote numa planilha a hora da primeira mensagem do cliente e a hora da primeira resposta escrita por uma pessoa da equipe, ou por um assistente que respondeu de fato o que foi perguntado.",
          "Não conte a saudação automática nem a mensagem de ausência como resposta. Elas avisam que a mensagem chegou, mas não respondem nada.",
          "Marque se a mensagem chegou dentro ou fora do horário de atendimento, e se a conversa ficou sem resposta.",
          "Calcule os números da tabela abaixo e guarde, para comparar com o mês seguinte.",
        ],
      },
      tabela: {
        legenda: "Os quatro números para acompanhar o tempo de resposta no WhatsApp e como calcular cada um",
        colunas: ["Número", "Como calcular", "O que mostra"],
        linhas: [
          ["Tempo mediano", "Ponha os tempos em ordem e pegue o do meio", "O tempo que o cliente típico espera, sem distorção de um caso fora da curva"],
          ["Respondidas em até uma hora", "Conversas respondidas em até 60 minutos, divididas pelo total", "Quanto do atendimento cumpre o que o cliente espera"],
          ["Sem resposta", "Conversas que nunca tiveram resposta, divididas pelo total", "Clientes perdidos sem ninguém perceber"],
          ["Fora do horário", "Os mesmos números, só para as mensagens que chegaram com a loja fechada", "Se a noite e o fim de semana estão custando venda"],
        ],
      },
      fechamento: [
        "A mediana é melhor que a média porque uma conversa respondida três dias depois puxa a média para cima e esconde o padrão. Olhe as duas, mas decida pela mediana e pelas conversas sem resposta.",
        "Repita a medição todo mês, na mesma semana do mês, e anote o que mudou na rotina. Assim fica claro se a mensagem de ausência nova, o responsável por turno ou o assistente fizeram diferença, e o número deixa de ser impressão.",
      ],
      fonte: "WhatsApp Business, página de recursos do aplicativo, lida em 15/12/2026.",
    },
    {
      id: "quanto-custa-demorar",
      titulo: "Quanto custa demorar: um exemplo e um caso real",
      paragrafos: [
        "Um exemplo ilustrativo: uma loja de móveis planejados recebe 80 pedidos de orçamento por mês no WhatsApp. Medindo como a seção anterior mostra, descobre que 20 deles esperaram mais de um dia pela primeira resposta e 6 nunca foram respondidos. Se a loja fecha um em cada oito orçamentos que atende em tempo, essas 26 conversas valem por volta de três vendas que, todo mês, provavelmente foram para o concorrente que respondeu antes.",
        "Para quem usa a API oficial do WhatsApp, a demora tem mais um custo. A empresa só pode mandar mensagem livre dentro da janela de atendimento de 24 horas, que abre e reinicia a cada mensagem do cliente. Passado esse prazo, só pode mandar modelos aprovados pela Meta, que são cobrados por mensagem.",
        "O caso real é o da [Motors Store](/cases/motors-store), revenda de seminovos em Curitiba, que pôs um agente de IA chamado Ney para atender no WhatsApp. Desde 21/10, ele atendeu 125 clientes e respondeu em até um minuto 93 de 100 primeiras mensagens, com mediana de 38 segundos. Desde 04/11, ele também entregou 37 contatos já qualificados ao CRM da loja, para os vendedores seguirem a conversa.",
      ],
      fonte:
        "Banco de dados da Motors Store, lido em 17/11/2026. Meta, preços das mensagens sem modelo da plataforma do WhatsApp Business, lida em 15/12/2026.",
    },
    {
      id: "como-reduzir",
      titulo: "Como responder mais rápido com o que o WhatsApp Business já tem",
      paragrafos: [
        "Antes de pensar em sistema, o aplicativo gratuito resolve boa parte da demora com recursos que pouca gente configura:",
      ],
      lista: {
        numerada: false,
        itens: [
          "Respostas rápidas para as perguntas que mais chegam, como preço, horário, endereço e formas de pagamento, chamadas com uma barra no teclado.",
          "Etiquetas para separar quem pediu orçamento, quem espera retorno e quem já comprou, e filtrar as conversas que ainda precisam de resposta.",
          "Mensagem de ausência fora do horário dizendo, com sinceridade, quando a empresa responde, como \"Amanhã a partir das 8h a gente te responde\".",
          "Horário de atendimento preenchido no perfil, para o cliente saber quando esperar resposta.",
          "Um responsável por vez pelo WhatsApp, com horário combinado, em vez de todo mundo olhar e ninguém responder.",
          "O mesmo número aberto em até quatro aparelhos ligados à conta, para quem está no balcão e quem está no escritório verem as mensagens, com a regra de quem responde o quê.",
        ],
      },
      fechamento: [
        "Some a isso o hábito de responder primeiro a conversa mais antiga, e não a mais fácil. Só a ordem já reduz o número de clientes esquecidos no fim da lista.",
      ],
      fonte: "WhatsApp Business, páginas de recursos do aplicativo e de aparelhos conectados, lidas em 15/12/2026.",
    },
    {
      id: "automatico-ou-pessoa",
      titulo: "Mensagem automática, menu ou agente de IA: o que conta como resposta",
      paragrafos: [
        "A saudação e a mensagem de ausência ajudam, mas o cliente que perguntou o preço continua sem o preço. Para o tempo de resposta cair de verdade fora do horário, alguém ou alguma coisa precisa responder o que foi perguntado.",
        "Um chatbot de menu resolve quando os pedidos cabem em poucas opções, como marcar horário ou pedir segunda via. Um agente de IA lê a pergunta como ela chega e responde com o que a empresa ensinou, e passa para uma pessoa quando não sabe. O [guia de chatbot para WhatsApp](/guias/chatbot-para-whatsapp) compara os dois e mostra quanto custa cada um.",
        "Rapidez sem conteúdo também atrasa. A primeira resposta boa traz o que o cliente pediu e o próximo passo: se a pergunta foi o preço do sofá de três lugares, vem o preço, o prazo de entrega e uma pergunta que leva a conversa adiante, como a cor ou o bairro para calcular o frete. Um \"Oi, tudo bem? Em que posso ajudar?\" para quem já disse o que queria conta como resposta na planilha, mas faz o cliente esperar de novo.",
      ],
    },
    {
      id: "sozinho-ou-com-ajuda",
      titulo: "O que dá para fazer sozinho e quando chamar alguém",
      paragrafos: [
        "Medir, configurar as respostas rápidas, as etiquetas e a mensagem de ausência e combinar quem responde dá para fazer sozinho, com o aplicativo gratuito e uma planilha.",
        "Vale chamar alguém quando a medição mostra muita conversa sem resposta mesmo com a rotina arrumada, quando a maior parte das mensagens chega fora do horário ou quando mais de uma pessoa atende o mesmo número e o cliente se perde entre elas. O [Atendimento com IA](/agente-de-ia-para-whatsapp) da V2O5 responde na hora, todos os dias, e entrega para a equipe só o cliente que precisa de uma pessoa.",
        "Se quiser saber antes onde o seu atendimento perde cliente, o [diagnóstico gratuito](/diagnostico) mostra o que corrigir primeiro.",
      ],
    },
  ],
  perguntas: [
    {
      pergunta: "Qual é um bom tempo de resposta no WhatsApp?",
      resposta:
        "Não existe uma regra oficial, mas 60% dos brasileiros esperam resposta em até uma hora no WhatsApp, segundo pesquisa da eLife. Em horário de atendimento, responder em minutos coloca a empresa na frente de quem leva horas.",
    },
    {
      pergunta: "O WhatsApp Business mostra o tempo de resposta?",
      resposta:
        "O aplicativo não mostra esse número. Dá para medir à mão, anotando numa planilha a hora da mensagem do cliente e a da primeira resposta numa amostra de conversas.",
    },
    {
      pergunta: "Mensagem de ausência conta como resposta?",
      resposta:
        "Ela avisa que a mensagem chegou e quando a empresa responde, mas não responde o que o cliente perguntou. Na medição, conte só a primeira resposta de verdade.",
    },
    {
      pergunta: "Como responder clientes fora do horário?",
      resposta:
        "Com a mensagem de ausência dizendo quando a empresa volta, o cliente pelo menos sabe quando esperar. Para responder de fato à noite e no fim de semana, é preciso alguém de plantão ou um agente de IA treinado com as informações da empresa.",
    },
  ],
  fontes: [
    { titulo: "Sebrae, WhatsApp se consolida nas vendas on-line (Pesquisa Pulso, 12ª edição), publicada em 16/04/2026, lida em 15/12/2026", url: SEBRAE_PULSO },
    { titulo: "Opinion Box: pesquisa WhatsApp no Brasil 2026", url: OPINION_BOX },
    { titulo: "Mobile Time, WhatsApp é o canal preferido do brasileiro para resolver urgências com empresas, publicada em 15/12/2023, lida em 15/12/2026", url: ELIFE_URGENCIA },
    { titulo: "Oldroyd, McElheran e Elkington, The Short Life of Online Sales Leads, Harvard Business Review, março de 2011, lida em 15/12/2026", url: HBR_LEADS },
    { titulo: "WhatsApp Business: recursos do aplicativo, lida em 15/12/2026", url: WHATSAPP_APP },
    { titulo: "Meta: preços das mensagens sem modelo, lida em 15/12/2026", url: META_PRECOS_SEM_MODELO },
    { titulo: "Case Motors Store: o agente Ney e os números lidos no banco da loja", url: "/cases/motors-store" },
    { titulo: "WhatsApp: aparelhos conectados no WhatsApp Business", url: WHATSAPP_APARELHOS },
  ],
  precosDeTerceiros: [],
  saida: { href: ATENDIMENTO.rota, texto: "Ver o Atendimento com IA" },
  publicadoEm: "2027-01-04",
  atualizadoEm: "2026-12-15",
  rascunho: false,
};

const INSTAGRAM_TERMOS = "https://help.instagram.com/581066165581870";
const STATCOUNTER_BUSCA = "https://gs.statcounter.com/search-engine-market-share/all/brazil";
const CETIC_TIC_EMPRESAS = "https://cetic.br/media/analises/TIC-Empresas-2025-lancamento.pdf";

/**
 * Guia 12 da pauta (15/12/2026): tenho Instagram, preciso de site? Sem os
 * preços dos pacotes da V2O5, como no guia de custo (pedido do Dyones em
 * 04/12/2026); o único preço é o do domínio, do Registro.br. O exemplo real é
 * o site da Motors Store, com os números do case.
 */
const PRECISO_DE_SITE_SE_TENHO_INSTAGRAM: Guia = {
  slug: "preciso-de-site-se-tenho-instagram",
  rota: "/guias/preciso-de-site-se-tenho-instagram",
  titulo: "Tenho Instagram, preciso de site?",
  descricao:
    "Tenho Instagram, preciso de site? O que o perfil faz, o que só o site faz no Google, o risco de depender da conta e quando dá para começar só com a rede social.",
  h1: "Tenho Instagram, preciso de site?",
  palavraChave: "preciso de site se tenho instagram",
  resposta:
    "Se o seu cliente procura no Google o que você vende, precisa: o Instagram mostra o negócio para quem já segue ou esbarra no perfil, e o site é o que aparece para quem pesquisa e o que continua seu se a conta cair. Se quase todos os clientes chegam por indicação e pelo próprio Instagram, dá para começar sem site, desde que o Perfil da Empresa no Google esteja completo.",
  secoes: [
    {
      id: "o-que-cada-um-faz",
      titulo: "O que o Instagram faz e o que só o site faz",
      paragrafos: [
        "O Instagram é ótimo para mostrar o trabalho, criar relação com quem já conhece a marca e puxar conversa no direct. O site entra em outro momento: quando alguém que nunca ouviu falar de você digita no Google \"marmita fit no Bigorrilho\" ou \"conserto de máquina de lavar em Curitiba\". No Brasil, o Google ficou com 88,41% das buscas em setembro de 2026, segundo a StatCounter.",
      ],
      tabela: {
        legenda: "O que o perfil no Instagram e o site próprio fazem por um pequeno negócio",
        colunas: ["O que o negócio precisa", "Perfil no Instagram", "Site próprio"],
        linhas: [
          ["Mostrar o trabalho para quem já segue", "Faz muito bem, com fotos, vídeos e stories", "Mostra, mas não é onde o seguidor está"],
          ["Ser achado por quem pesquisa no Google", "Depende do que o Google escolhe mostrar do perfil, sem uma página por serviço", "Cada serviço ganha uma página pensada para a busca"],
          ["Explicar serviço, preço, prazo e área atendida", "Fica espalhado entre posts e destaques", "Fica organizado, uma página por assunto"],
          ["Saber de onde veio o cliente", "Só dentro do próprio aplicativo", "Dá para medir o caminho até o WhatsApp"],
          ["Controlar o endereço e o conteúdo", "As regras e o alcance são da plataforma", "O domínio e o conteúdo são da empresa"],
        ],
      },
      fechamento: [
        "Os dois não competem. O caminho que funciona para a maioria dos pequenos negócios é o Instagram trazendo quem já se interessou e o site trazendo quem está procurando, com os dois levando para o mesmo WhatsApp.",
        "Um exemplo ilustrativo: uma confeiteira do Água Verde vende bolos de festa só pelo Instagram e tem a agenda cheia nos fins de semana de quem já a segue. Quem nunca viu o perfil e pesquisa \"bolo de aniversário no Água Verde\" encontra as confeitarias que têm site e perfil no Google. Com uma página para bolos de aniversário, outra para casamento e o WhatsApp em todas, ela passa a disputar também esse cliente, sem mudar nada no Instagram.",
      ],
      fonte: "StatCounter, participação dos buscadores no Brasil em setembro de 2026, lida em 15/12/2026.",
    },
    {
      id: "conta-emprestada",
      titulo: "O perfil fica nas regras da plataforma",
      paragrafos: [
        "Quem vende só pelo Instagram construiu a vitrine num terreno que não é dele. Os Termos de Uso do Instagram dizem que a empresa pode parar de fornecer todo o serviço ou parte dele, inclusive desativando o acesso da conta, para proteger a comunidade ou se entender que os termos e as políticas foram violados. Também podem mudar ou encerrar o serviço quando acharem necessário.",
        "Na prática, isso aparece de três jeitos: a conta suspensa por engano e o tempo perdido para recuperar, a conta invadida, e o alcance que cai de um mês para o outro porque o aplicativo mudou a forma de mostrar os posts. Em qualquer um deles, o cliente que procurava você pelo perfil não encontra mais nada.",
        "O site, com domínio próprio, continua no ar nesses três casos. É ele que guarda o endereço que vai no cartão, na fachada e no carro, e que leva o cliente ao WhatsApp mesmo quando o perfil está fora do ar.",
        "Três cuidados reduzem o risco de depender só do perfil:",
      ],
      lista: {
        numerada: false,
        itens: [
          "Guarde o contato de quem compra fora do aplicativo, numa planilha ou num CRM, para conseguir falar com o cliente se o perfil sumir.",
          "Ative a verificação em duas etapas da conta e use um e-mail da empresa no cadastro, e não o de um funcionário.",
          "Ponha o endereço do site na bio, no cartão e na embalagem, para o cliente saber onde achar você fora do Instagram.",
        ],
      },
      fonte: "Instagram, Termos de Uso, seção 6 (remoção de conteúdo e desativação ou encerramento da conta), lida em 15/12/2026.",
    },
    {
      id: "quem-ja-tem",
      titulo: "Quantos pequenos negócios têm site",
      paragrafos: [
        "Ter site ainda não é regra entre os pequenos. Na pesquisa TIC Empresas 2025, do Cetic.br, 53% das pequenas empresas tinham site, e esse número oscila entre 49% e 54% desde 2019. A pesquisa ouviu 4.174 empresas com dez pessoas ou mais, então entre os microempreendedores a proporção tende a ser menor.",
        "Na 12ª Pesquisa Pulso dos Pequenos Negócios do Sebrae, de 2026, 82% dos empreendedores disseram que o WhatsApp é o principal canal de comunicação e venda, o Instagram apareceu em segundo, com 57%, e a loja virtual própria caiu de 14% em 2021 para 10% em 2026.",
        "Ou seja, perto de metade das pequenas empresas ainda não tem um lugar próprio para ser achado no Google. Para quem tem, um site simples, rápido e com uma página para cada serviço já sai na frente de quem depende só do perfil.",
      ],
      fonte:
        "Cetic.br, TIC Empresas 2025, apresentação de lançamento publicada em 15/06/2026; Sebrae, Pesquisa Pulso dos Pequenos Negócios, 12ª edição, publicada em 16/04/2026; as duas lidas em 15/12/2026.",
    },
    {
      id: "quando-da-para-esperar",
      titulo: "Quando dá para ficar só no Instagram por enquanto",
      paragrafos: ["Nem todo negócio precisa de site no primeiro mês. Dá para esperar quando estas três coisas são verdade:"],
      lista: {
        numerada: false,
        itens: [
          "Quase todos os clientes chegam por indicação, pelo próprio Instagram ou passando na porta, e quase ninguém diz que achou você no Google.",
          "A agenda já está cheia com os clientes que chegam assim.",
          "O Perfil da Empresa no Google está criado, verificado e completo, com telefone, horário, fotos e o link do WhatsApp, para quem pesquisa achar pelo menos o mapa.",
        ],
      },
      fechamento: [
        "Se uma delas deixar de ser verdade, como uma agenda com buracos ou um concorrente aparecendo na sua frente no Google, é hora do site. O perfil no Google é gratuito e resolve parte da busca local, mas não tem espaço para explicar cada serviço como uma página própria.",
        "Para saber de onde os clientes vêm, pergunte nas primeiras mensagens, durante um mês, como a pessoa achou você, e anote numa planilha. Se \"pesquisei no Google\" quase não aparece, pode ser que ninguém procure, mas também pode ser que você simplesmente não apareça para quem procura, e vale pesquisar o seu serviço e o seu bairro para ver quem aparece no lugar.",
      ],
    },
    {
      id: "o-site-que-funciona",
      titulo: "O que um site de pequeno negócio precisa ter",
      paragrafos: ["Um site que trabalha junto com o Instagram não precisa ser grande. Precisa de:"],
      lista: {
        numerada: false,
        itens: [
          "Domínio próprio, como suaempresa.com.br. O .com.br custa R$ 40 por ano no Registro.br, no CNPJ da sua empresa.",
          "Uma página para cada serviço importante, com o nome que o cliente usa na busca, o que está incluído, o prazo e a região atendida.",
          "Botão de WhatsApp em todas as páginas, levando para o mesmo número do perfil.",
          "Abrir rápido no celular, porque é dele que vem a maior parte das visitas.",
          "Endereço ou área atendida, horário e o link para o Instagram, para quem chega pelo Google conhecer o trabalho.",
        ],
      },
      fechamento: [
        "O site da [Motors Store](/cases/motors-store), revenda de seminovos em Curitiba, mostra o que o perfil sozinho não faz: o estoque entra sozinho do Revenda Mais, com 148 veículos sincronizados, e o site tem 26 guias publicados para quem pesquisa antes de comprar. De 05/09 a 17/11, os formulários do site trouxeram 131 leads, e 113 deles chegaram ligados ao veículo que motivou o contato.",
      ],
      fonte:
        "Registro.br, preço do domínio .br, lido em 15/12/2026. StatCounter, acesso por celular, computador e tablet no Brasil, lido em 15/12/2026. Banco de dados da Motors Store, lido em 17/11/2026.",
    },
    {
      id: "sozinho-ou-com-ajuda",
      titulo: "O que dá para fazer sozinho e quando chamar alguém",
      paragrafos: [
        "Registrar o domínio, montar o Perfil da Empresa no Google e fazer uma primeira página num construtor de sites dá para fazer sozinho. O que costuma dar trabalho é o que vem depois: a página abrir rápido no celular, aparecer no Google para a busca certa e levar o contato até o WhatsApp sem se perder.",
        "Se for usar um construtor de sites pronto, confira três coisas antes de escolher: se dá para usar o seu próprio domínio, se a página abre rápido no celular e se você consegue levar o conteúdo embora caso troque de serviço. Depois que o site estiver no ar, cadastre-o no Search Console, a ferramenta gratuita do Google que mostra por quais buscas ele está aparecendo e quantas pessoas clicaram.",
        "Vale chamar alguém quando o site precisa aparecer em buscas disputadas, quando cada serviço precisa da sua página ou quando o site tem que puxar informação de um sistema, como estoque, agenda ou catálogo. O [guia de quanto custa criar um site](/guias/quanto-custa-criar-um-site) explica o que muda o preço, e a página de [Sites & Integrações](/criacao-de-sites) mostra os pacotes da V2O5.",
        "Se quiser saber antes onde o seu negócio perde cliente na internet, o [diagnóstico gratuito](/diagnostico) mostra o que corrigir primeiro.",
      ],
    },
  ],
  perguntas: [
    {
      pergunta: "O Perfil da Empresa no Google não basta?",
      resposta:
        "Ele é gratuito e coloca o negócio no mapa, e todo pequeno negócio deveria ter o seu. Mas o perfil não tem uma página para cada serviço, e o site é o que aparece para buscas mais detalhadas e leva o cliente até o WhatsApp.",
    },
    {
      pergunta: "Quanto custa ter um site com domínio próprio?",
      resposta:
        "O domínio .com.br custa R$ 40 por ano no Registro.br. O resto depende do que o site precisa fazer, e o guia de quanto custa criar um site explica o que entra no preço.",
    },
    {
      pergunta: "O link na bio substitui um site?",
      resposta:
        "O link na bio organiza os contatos para quem já está no perfil, mas não aparece para quem pesquisa no Google e continua dependendo da conta. Ele ajuda, e o site resolve outra parte do caminho.",
    },
    {
      pergunta: "E se a minha conta do Instagram for desativada?",
      resposta:
        "Os Termos de Uso permitem que o Instagram pare de fornecer o serviço ou desative o acesso da conta. Com site e domínio próprios, o cliente continua achando a empresa e chegando ao WhatsApp enquanto você tenta recuperar o perfil.",
    },
  ],
  fontes: [
    { titulo: "StatCounter: participação dos buscadores no Brasil (em inglês), lida em 15/12/2026", url: STATCOUNTER_BUSCA },
    { titulo: "Instagram: Termos de Uso, lidos em 15/12/2026", url: INSTAGRAM_TERMOS },
    { titulo: "Cetic.br: TIC Empresas 2025, apresentação de lançamento, publicada em 15/06/2026, lida em 15/12/2026", url: CETIC_TIC_EMPRESAS },
    { titulo: "Sebrae, WhatsApp se consolida nas vendas on-line (Pesquisa Pulso, 12ª edição), publicada em 16/04/2026, lida em 15/12/2026", url: SEBRAE_PULSO },
    { titulo: "Registro.br: preço do domínio .br", url: REGISTRO_BR },
    { titulo: "StatCounter: acesso por celular, computador e tablet no Brasil (em inglês)", url: STATCOUNTER },
    { titulo: "Case Motors Store: o site de estoque e os números lidos no banco da loja", url: "/cases/motors-store" },
  ],
  precosDeTerceiros: [{ valor: "R$ 40", deQuem: "Registro.br, domínio .br por ano", url: REGISTRO_BR }],
  saida: { href: SITES.rota, texto: "Ver Sites & Integrações" },
  publicadoEm: "2027-01-04",
  atualizadoEm: "2026-12-15",
  rascunho: false,
};

export const GUIAS: Guia[] = [
  CHATBOT_PARA_WHATSAPP,
  QUANTO_CUSTA_UM_SITE,
  COMO_APARECER_NO_GOOGLE_MAPS,
  COMO_PEDIR_AVALIACAO_NO_GOOGLE,
  TEMPO_DE_RESPOSTA_NO_WHATSAPP,
  PRECISO_DE_SITE_SE_TENHO_INSTAGRAM,
];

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
