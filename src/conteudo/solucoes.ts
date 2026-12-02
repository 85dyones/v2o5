import { SITE_PADRAO } from "@/conteudo/sitePadrao";
import { listaDeSistemasIntegraveis } from "@/conteudo/diagnostico";
import { CASE_MOTORS } from "@/conteudo/case";
import { CASE, MARCA_DO_SITE, VISAO_360, type Vinheta } from "@/conteudo/home";
import { capacidade, mensalEmTexto, precoEmTexto, type Pilar } from "@/conteudo/precos";
import { ofertaDa, PLANOS_DE_CONTINUIDADE, precoDeEntrada, type IdOferta } from "@/conteudo/ofertas";
import type { Etapa } from "@/lib/tokens";

/**
 * As páginas de solução (plano, seções 3.2 e 4.2): uma por linha do
 * cardápio, com o H1 igual à busca-alvo, a resposta em duas frases no
 * primeiro parágrafo, o problema, o que entra, como funciona, o que roda na
 * Motors Store (só o que roda, com número do case) e as perguntas, que viram
 * FAQPage. Há dois tipos: as páginas das soluções (`oferta`: Presença, Sites
 * e, desde 25/11/2026, o Atendimento com IA na página do agente, no lugar do
 * Sprint), com os pacotes e o preço de referência de `ofertas.ts`; e as
 * páginas de recurso (CRM e automação), sem valor, que dizem como a linha
 * entra no Atendimento com IA. Todo preço citado aqui sai de `ofertas.ts`,
 * nunca digitado. Tudo que é número
 * sai de `CASE`, `CASE_MOTORS` ou da evidência da Visão 360, com fonte. `tests/solucoes.test.ts` confere.
 *
 * Sobre o agente: desde 17/11/2026 a página cita o Ney, agente de IA da
 * Motors Store em produção desde 21/10, com os números de
 * `CASE_MOTORS.atendimento`; a demonstração rotulada como fictícia continua.
 */

export interface Numero {
  valor: number;
  complemento: string;
  texto: string;
}

export interface Solucao {
  rota: string;
  /** A capacidade em `precos.ts` (`CAPACIDADES`), dado interno: o nome da linha. Nenhum valor dela é publicado. */
  linha: string;
  pilar: Pilar;
  etapa: Etapa;
  /** A etapa que a etiqueta mostra, quando não é a da cor (`NOME_DA_ETAPA`, 26/11/2026). */
  fase?: Etapa;
  vinheta: Vinheta;
  sobretitulo: string;
  /** H1: a busca-alvo da página, em frase. */
  titulo: string;
  /** Curto de propósito: o LCP é o H1. */
  resumo: string;
  fatos: { rotulo: string; valor: string }[];
  problema: { titulo: string; texto: string; fonte?: string; href?: string };
  entregas: { titulo: string; texto: string }[];
  comoFunciona: { titulo: string; texto: string }[];
  /** Só quando a linha roda na Motors Store; os números são os do case, por referência. */
  naMotors?: { titulo: string; texto: string; numeros: Numero[]; /** Quando os números não são os do funil (o Ney). */ fonte?: string };
  /** Página de recurso: como a linha entra no Atendimento com IA, a ficha "Na solução" (sem valor). */
  naSolucao?: string;
  /** Página de solução (27/10/2026): os pacotes de `ofertas.ts` no lugar da ficha "Na solução". */
  oferta?: IdOferta;
  /** Título e texto da seção "como funciona", quando não é "Do diagnóstico ao ar.". */
  como?: { titulo: string; apagado: string; texto: string };
  perguntas: { pergunta: string; resposta: string }[];
  /** Ids de `LINHAS` (home.ts) que combinam com esta. */
  relacionadas: string[];
}

const SITES = ofertaDa("sites");
const PRESENCA = ofertaDa("presenca");
const ATENDIMENTO = ofertaDa("atendimento");
const continuidade = (i: number) => PLANOS_DE_CONTINUIDADE[i];

/** "a partir de R$ 1.900": o preço de entrada da solução. */
const entrada = (o: typeof SITES) => precoEmTexto({ valor: precoDeEntrada(o), aPartirDe: true });

/** "Os pacotes: Landing Page, R$ 1.900; ...": a resposta de preço do FAQ, sempre da tabela. */
const listaDePrecos = (o: typeof SITES) =>
  `Os pacotes: ${o.pacotes
    .map((p) => `${p.nome}, ${precoEmTexto(p.preco)}${p.mensal ? `, com mensalidade opcional de ${mensalEmTexto(p.mensal.valor)}` : ""}`)
    .join("; ")}`;

export const SOLUCOES: Solucao[] = [
  {
    rota: "/criacao-de-sites",
    linha: "sites",
    oferta: "sites",
    pilar: "mapa",
    etapa: "azul",
    fase: "violeta",
    vinheta: "site",
    sobretitulo: "Sites & Integrações",
    titulo: "Criação de sites profissionais que levam o cliente até o seu WhatsApp.",
    resumo:
      "Site próprio, achado no Google e rápido no celular, que mostra de onde veio cada cliente. Se precisar, ele se liga ao seu sistema.",
    fatos: [
      { rotulo: "Resolve", valor: SITES.resolve },
      { rotulo: "Preço de entrada", valor: `${entrada(SITES)}, da landing page ao site conectado` },
      { rotulo: "Entrega-base", valor: "Onze itens iguais em todo site da V2O5, das páginas que o Google entende à entrega documentada" },
      {
        rotulo: "Funcionando",
        valor: `Motors Store: site de estoque com ${CASE.numeros[1].valor} veículos sincronizados e ${CASE.numeros[0].valor} guias`,
      },
    ],
    problema: {
      titulo: "Quem procura no Google acha o concorrente.",
      texto:
        "O site de template carrega devagar no celular, junta todos os produtos ou serviços numa página só e deixa o WhatsApp escondido no rodapé. O Google só acha o que existe como página, e quem não encontra o botão desiste antes de chamar.",
    },
    entregas: SITE_PADRAO.itens,
    comoFunciona: [
      {
        titulo: "Diagnóstico",
        texto: "45 minutos com o fundador sobre presença, busca, o que a empresa vende e os sistemas que ela já usa.",
      },
      {
        titulo: "Proposta e estrutura",
        texto: "O pacote, as páginas e as integrações fechados por escrito. O mapa de páginas sai da busca real.",
      },
      {
        titulo: "Construção e medição",
        texto: "O site fica num endereço de teste, é medido no celular e tem as integrações conferidas antes de publicar.",
      },
      {
        titulo: "Publicação",
        texto: "Troca de DNS, Search Console e Perfil da Empresa. Depois, a continuidade, se você quiser.",
      },
    ],
    naMotors: {
      titulo: "No ar na Motors Store.",
      texto:
        "Site de estoque com vitrine, ficha de veículo, páginas por marca e modelo e seis páginas locais. O estoque entra sozinho do Revenda Mais.",
      numeros: [CASE.numeros[1], CASE.numeros[0]],
      fonte: "Banco de dados da Motors Store, lido em 17/11/2026.",
    },
    perguntas: [
      {
        pergunta: "Quanto custa um site profissional?",
        resposta: `${listaDePrecos(SITES)}. São preços de referência: o valor fechado sai em proposta, depois de conhecer o escopo e o sistema que o site precisa ligar. O diagnóstico inicial, de 45 minutos, é gratuito.`,
      },
      {
        pergunta: "Posso aproveitar o site que já tenho?",
        resposta:
          "O diagnóstico começa pelo site atual: velocidade, páginas, tags. Se a base for boa, a V2O5 trabalha em cima dela; se não, migra o conteúdo que vale e refaz o resto.",
      },
      {
        pergunta: "O site se liga ao meu CRM ou ao meu sistema de gestão?",
        resposta:
          "No Site Conectado, sim. A integração entra na proposta depois de verificar a documentação, o acesso, os limites e os custos do sistema. Compatibilidade com qualquer sistema não é prometida.",
      },
      {
        pergunta: "E depois que o site vai ao ar?",
        resposta: `A continuidade é opcional. O ${continuidade(0).nome} (${mensalEmTexto(continuidade(0).mensal)}) inclui hospedagem, SSL, backup e até 1 hora de suporte por mês. Site com integração costuma seguir com as ${continuidade(1).nome} (${mensalEmTexto(continuidade(1).mensal)}).`,
      },
      {
        pergunta: "O site fica no meu nome?",
        resposta:
          "Sim. Domínio e código ficam no nome da sua empresa, com o projeto pago. Hospedagem e dados seguem os termos do contrato, e com o Cuidado Técnico a V2O5 cuida da hospedagem.",
      },
      {
        pergunta: "Preciso ter fotos e textos prontos?",
        resposta: "Os textos a V2O5 escreve e revisa com você. Fotos e vídeos ficam com a sua equipe ou com um fotógrafo parceiro que a V2O5 indica, contratado à parte.",
      },
      {
        pergunta: "O site vem com loja virtual?",
        resposta:
          "Não. Loja com pagamento fica fora dos pacotes. O site vende por WhatsApp, formulário e telefone, com a origem de cada contato gravada.",
      },
    ],
    relacionadas: ["agente", "avaliacoes", "crm"],
  },
  {
    rota: "/agente-de-ia-para-whatsapp",
    linha: "atendimento",
    oferta: "atendimento",
    pilar: "operacao",
    etapa: "ambar",
    fase: "verde",
    vinheta: "agente",
    sobretitulo: "Atendimento com IA",
    titulo: "Agente de IA para WhatsApp que responde na hora e chama a pessoa certa.",
    resumo:
      "O cliente tem resposta à noite e no fim de semana, com as informações do seu negócio. A equipe entra quando a conversa pede.",
    fatos: [
      { rotulo: "Resolve", valor: ATENDIMENTO.resolve },
      { rotulo: "Preço de entrada", valor: `${entrada(ATENDIMENTO)}, do Atendimento Essencial ao Integrado` },
      { rotulo: "Custos de terceiros", valor: "Uso do modelo de IA e mensagens do WhatsApp, pelo valor do provedor, discriminados na proposta" },
    ],
    problema: {
      titulo: "O contato chega às 21h e é respondido no dia seguinte.",
      texto: `Quem manda mensagem fora do horário também está conversando com o concorrente. ${VISAO_360.evidencia.texto}`,
      fonte: VISAO_360.evidencia.fonte,
      href: VISAO_360.evidencia.href,
    },
    entregas: [
      {
        titulo: "Responde com o que a empresa sabe",
        texto:
          "Base de conhecimento com produtos, serviços, horários, condições e perguntas frequentes. O agente só fala do que está lá, e diz quando não sabe.",
      },
      {
        titulo: "Pergunta antes de passar",
        texto:
          "Faz as perguntas que importam para o seu negócio (o que a pessoa procura, para quando, como quer pagar, o bairro) e anota no CRM com a origem do contato.",
      },
      {
        titulo: "Agenda e avisa",
        texto: "Marca o horário ou a visita na agenda e avisa no WhatsApp quem vai atender.",
      },
      {
        titulo: "Passa para uma pessoa",
        texto:
          "Quando a conversa pede alguém, o agente chama a pessoa certa da equipe com o histórico inteiro. Ninguém pergunta tudo de novo.",
      },
      {
        titulo: "API oficial do WhatsApp",
        texto: "Número verificado no nome da empresa, modelos de mensagem aprovados e um jeito fácil de o cliente parar de receber. As mensagens são cobradas pela Meta, e o valor fica discriminado na proposta.",
      },
      {
        titulo: "Roteiro ajustado todo mês",
        texto: "A V2O5 lê as conversas, corrige o roteiro e amplia a base de conhecimento. Faz parte da continuidade, quando contratada.",
      },
    ],
    comoFunciona: [
      {
        titulo: "Diagnóstico",
        texto: "O que a equipe responde hoje, quantas vezes por dia e em que ponto o cliente desiste.",
      },
      {
        titulo: "Base e roteiro",
        texto: "Montamos a base de conhecimento com você e escrevemos o roteiro no tom da empresa.",
      },
      {
        titulo: "Teste com a equipe",
        texto: "O agente roda num número de teste da V2O5 até a equipe aprovar as respostas.",
      },
      {
        titulo: "No ar e medido",
        texto: "Entra no número oficial da empresa. Toda conversa fica no CRM, com origem e desfecho.",
      },
    ],
    naMotors: {
      titulo: "O Ney atende o WhatsApp da Motors Store.",
      texto:
        "O agente de IA da loja responde com o estoque real, preenche a ficha e passa o cliente pronto ao CRM do Revenda Mais quando ele marca a visita, chega à simulação ou pede uma pessoa.",
      numeros: [CASE_MOTORS.atendimento.numeros[1], CASE_MOTORS.atendimento.numeros[2]],
      fonte: CASE_MOTORS.atendimento.fonte,
    },
    perguntas: [
      {
        pergunta: "Quanto custa?",
        resposta: `${listaDePrecos(ATENDIMENTO)}. São preços de referência: o valor fechado sai em proposta, depois de conhecer o atendimento de hoje e o sistema que o agente precisa ligar.`,
      },
      {
        pergunta: "O agente de IA atende sozinho?",
        resposta:
          "Em parte. Responde sozinho na hora, com as informações do seu negócio, e chama alguém da equipe quando a conversa pede uma pessoa. A conversa fica registrada na lista de contatos, com a origem de cada um.",
      },
      {
        pergunta: "E se o cliente perguntar algo que a base não tem?",
        resposta:
          "O agente diz que vai verificar e chama uma pessoa. Ele só afirma o que está na base: inventar resposta é o que a V2O5 mais evita.",
      },
      {
        pergunta: "Funciona no número que eu já uso?",
        resposta:
          "Sim, pela API oficial do WhatsApp, com o número verificado no nome da empresa. Os testes rodam num número da V2O5 até a equipe aprovar.",
      },
      {
        pergunta: "Quanto custam a IA e as mensagens?",
        resposta:
          "São custos de terceiros: o modelo de IA e as mensagens do WhatsApp. Ficam discriminados na proposta, separados do valor da implantação, com teto mensal combinado e aviso antes de ultrapassá-lo.",
      },
      {
        pergunta: "Preciso de um CRM?",
        resposta:
          "Não precisa ter um antes. O agente registra cada conversa na lista de contatos que a V2O5 entrega ou, por integração, no sistema que você já usa.",
      },
    ],
    relacionadas: ["crm", "automacao", "posvenda"],
  },
  {
    rota: "/automacao-com-ia",
    linha: "automacao",
    pilar: "operacao",
    etapa: "azul",
    vinheta: "fluxo",
    sobretitulo: "Automação de tarefas",
    titulo: "Automação com IA para as tarefas repetidas do seu negócio.",
    resumo:
      "O aviso de pedido pronto e o convite para avaliar passam a sair sozinhos, pelo WhatsApp e pelo sistema que você já usa.",
    fatos: [
      { rotulo: "Na solução", valor: "Entra no Atendimento com IA quando uma tarefa repetida trava o atendimento ou a venda" },
      { rotulo: "Manutenção", valor: "definida na proposta ou na continuidade, se contratada" },
      { rotulo: "Funcionando", valor: `Motors Store: ${CASE.numeros[1].valor} veículos sincronizados com o Revenda Mais` },
    ],
    problema: {
      titulo: "A tarefa existe, mas mora na cabeça de uma pessoa.",
      texto:
        "Avisar que o pedido está pronto, mandar o obrigado, pedir a avaliação no dia seguinte, lembrar quem comprou de voltar. Cada passo é feito à mão, quando dá tempo, e trava quando a pessoa sai de férias.",
    },
    entregas: [
      {
        titulo: "Um fluxo por tarefa",
        texto: "Cada rotina vira um fluxo no n8n, entregue, testado e documentado. Você vê o que ele faz e quando rodou.",
      },
      {
        titulo: "Integração com o que você usa",
        texto: "WhatsApp, planilha, agenda, e-mail, o CRM e o sistema de gestão que você já usa. Já funciona hoje: o estoque do Revenda Mais.",
      },
      {
        titulo: "IA onde faz diferença",
        texto:
          "Classificar uma mensagem, resumir uma conversa, escrever um descritivo a partir da ficha. O texto da IA é conferido antes de sair, para não inventar dado.",
      },
      {
        titulo: "Alertas para a equipe",
        texto: "O cliente sem resposta, o orçamento sem retorno, o catálogo que não se atualizou: a pessoa certa recebe o aviso no WhatsApp.",
      },
      {
        titulo: "Registro de cada execução",
        texto: "Toda rodada fica registrada, com erro ou sucesso, e o erro gera aviso. A correção entra na manutenção.",
      },
      {
        titulo: "O fluxo é seu",
        texto: "Roda no n8n da infraestrutura da V2O5, com backup e monitoramento. Se sair, leva o fluxo exportado em arquivo.",
      },
    ],
    comoFunciona: [
      { titulo: "A tarefa como é hoje", texto: "Com quem faz a tarefa hoje, anotamos cada passo e onde ela costuma travar." },
      { titulo: "Fluxo em teste", texto: "O fluxo roda junto com o jeito manual até os dois darem o mesmo resultado." },
      { titulo: "No ar", texto: "Passa a rodar sozinho, com alerta de erro e registro de cada execução." },
      { titulo: "Manutenção", texto: "Ajustes e correções dentro do período e do escopo definidos na proposta." },
    ],
    naMotors: {
      titulo: "Rodando na Motors Store.",
      texto:
        "Sincronização do estoque com o Revenda Mais, entrada das conversas do WhatsApp pela Evolution API, rodada do atendimento a cada 15 minutos e alerta de falha de integração.",
      numeros: [CASE.numeros[1]],
      fonte: "Banco de dados da Motors Store, lido em 17/11/2026.",
    },
    naSolucao:
      "A automação entra no Atendimento com IA quando uma tarefa repetida trava o atendimento: avisar a equipe, registrar o contato, atualizar o estoque ou o catálogo do site. A proposta diz quantos fluxos entram e o que cada um faz.",
    perguntas: [
      {
        pergunta: "O que conta como um fluxo?",
        resposta: `Uma tarefa do começo ao fim. Por exemplo: quando o atendimento é concluído na agenda, o fluxo avisa a equipe, manda ao cliente o horário de retirada e, no dia seguinte, pede a avaliação. Tudo isso é um fluxo só. A proposta diz quantos fluxos entram.`,
      },
      {
        pergunta: "Preciso trocar o sistema que já uso?",
        resposta:
          `Não. A V2O5 liga o que você já usa: a agenda, o catálogo, o estoque ou o CRM, depois de verificar a documentação e o acesso de cada um. Já funciona hoje: o estoque do Revenda Mais sincronizado com o site da Motors Store. Na revenda de veículos, ${listaDeSistemasIntegraveis()} entram do mesmo jeito, como fluxo de integração.`,
      },
      {
        pergunta: "E quando o fluxo quebra?",
        resposta:
          "Ele avisa. Toda execução fica registrada, e a correção entra na manutenção prevista na proposta ou na continuidade.",
      },
      {
        pergunta: "Dá para usar IA sem inventar dado?",
        resposta:
          "Dá, com validação: o modelo só escreve a partir do que a ficha confirma, e a saída é conferida antes de publicar. É assim que o descritivo de veículo da Motors Store funciona.",
      },
      {
        pergunta: "Por que n8n?",
        resposta:
          "Roda na infraestrutura da V2O5, sem cobrança por tarefa executada, e o fluxo é exportável em arquivo se você sair.",
      },
    ],
    relacionadas: ["crm", "agente", "posvenda"],
  },
  {
    rota: "/crm-com-whatsapp",
    linha: "crm",
    pilar: "operacao",
    etapa: "azul",
    vinheta: "crm",
    sobretitulo: "CRM com WhatsApp",
    titulo: "CRM com WhatsApp para saber quem atender e quem chamar de volta.",
    resumo:
      "Seus clientes num lugar só, com a conversa do WhatsApp e a origem de cada um, para saber quem atender e quem chamar de volta.",
    fatos: [
      { rotulo: "Na solução", valor: "Entra no Atendimento com IA quando os contatos ficam espalhados entre conversas e planilhas" },
      { rotulo: "O que entra", valor: "Etapas e campos do seu negócio, WhatsApp dentro do CRM, banco de dados próprio e treinamento da equipe, conforme o escopo" },
      { rotulo: "Funcionando", valor: "Motors Store: o cliente atendido pelo agente de IA chega ao CRM do Revenda Mais com a origem e a ficha" },
    ],
    problema: {
      titulo: "Os clientes moram no celular de quem atende.",
      texto:
        "Quem já comprou e quem pediu orçamento e sumiu ficam espalhados entre as conversas e uma planilha. Ninguém sabe de onde veio cada cliente nem quem está na hora de voltar, e, quando quem atende troca de celular ou sai, os contatos vão junto. O CRM de prateleira resolve metade e cobra por cabeça.",
    },
    entregas: [
      {
        titulo: "Cada cliente com a origem",
        texto: "Cada cliente entra com a origem: Google, Instagram, site ou indicação. Você sabe de onde vem quem compra.",
      },
      {
        titulo: "WhatsApp dentro do CRM",
        texto: "As conversas ficam junto de cada cliente, com o histórico. O agente de IA e a equipe trabalham no mesmo lugar.",
      },
      {
        titulo: "Aviso na hora certa",
        texto: "Cliente esperando resposta, horário marcado, orçamento sem retorno: quem cuida dele recebe o aviso. Entra no Atendimento Integrado.",
      },
      {
        titulo: "Do jeito do seu negócio",
        texto:
          "Os campos são os do seu ramo: o pet e o porte, o procedimento da clínica, o carro da oficina, o veículo de interesse na revenda.",
      },
      {
        titulo: "Banco de dados e backup",
        texto: `Os dados ficam num banco de dados só seu, com exportação quando você pedir. Com as ${continuidade(1).nome}, o backup é diário.`,
      },
    ],
    comoFunciona: [
      { titulo: "Diagnóstico", texto: "Como o cliente é atendido hoje, da primeira mensagem à venda, e se ele volta a comprar." },
      { titulo: "Etapas e campos", texto: "Desenhamos as etapas e os campos com você e com quem atende." },
      { titulo: "Importação", texto: "Os contatos que existem, em planilha ou no sistema antigo, entram com origem e etapa." },
      { titulo: "Treinamento e ajuste", texto: "A equipe é treinada na implantação e, no primeiro mês, a V2O5 ajusta o que a rotina pedir." },
    ],
    naMotors: {
      titulo: "O painel da Motors Store.",
      texto:
        "O cliente que o Ney atende vai ao CRM do Revenda Mais com a origem, o carro e a ficha, e o painel da loja mostra quem está com o agente, quem já foi ao CRM e quem precisa do dono.",
      numeros: [CASE_MOTORS.numeros.itens[0], CASE_MOTORS.atendimento.numeros[2]],
      fonte: `${CASE.fonte} Envios ao CRM de 04/11 a 17/11/2026.`,
    },
    naSolucao:
      "O CRM entra no Atendimento com IA quando os contatos se perdem entre conversas e planilhas. No Essencial, a lista de contatos com a origem; no Integrado, a ligação com o CRM ou o sistema que a empresa já usa, com as etapas e os campos desenhados com a equipe e o aviso para quem cuida do cliente.",
    perguntas: [
      {
        pergunta: "Posso integrar com o sistema que já uso?",
        resposta: `Sim, no Atendimento Integrado: a agenda, o catálogo, o estoque ou o CRM que você já usa, depois de verificar a documentação e o acesso. Já funciona hoje: o estoque do Revenda Mais. Na revenda de veículos, ${listaDeSistemasIntegraveis()} entram do mesmo jeito.`,
      },
      {
        pergunta: "O WhatsApp fica dentro do CRM?",
        resposta:
          "Sim. As conversas ficam junto de cada cliente, com o histórico, pela API oficial ou pelo Chatwoot, e o agente de IA trabalha no mesmo lugar que a equipe.",
      },
      {
        pergunta: "E se eu sair?",
        resposta: "Os dados ficam num banco de dados do seu negócio, com exportação quando você pedir. Os termos de saída e de continuidade ficam no contrato.",
      },
      {
        pergunta: "Serve para o meu tipo de negócio?",
        resposta: "Serve. Os campos e as etapas são desenhados com você, do pet shop à oficina. O case em produção é o de uma revenda de veículos, a Motors Store.",
      },
      {
        pergunta: "Quantas pessoas podem usar?",
        resposta: "Quantas pessoas usam e quantos contatos entram fica definido na proposta, conforme o tamanho da equipe e da lista de clientes.",
      },
    ],
    relacionadas: ["agente", "automacao", "posvenda"],
  },
  {
    rota: "/presenca-digital-local",
    linha: "presenca",
    oferta: "presenca",
    pilar: "mapa",
    etapa: "verde",
    fase: "violeta",
    vinheta: "perfil",
    sobretitulo: "Presença Digital Local",
    titulo: "Presença digital para negócios locais: o cliente acha você no Google e chama no WhatsApp.",
    resumo: "Perfil no Google, redes e WhatsApp organizados, com pedido de avaliação, modelos de conteúdo e, se quiser, a rotina mensal de publicações.",
    fatos: [
      { rotulo: "Resolve", valor: PRESENCA.resolve },
      {
        rotulo: "Preço de entrada",
        valor: `${entrada(PRESENCA)}, com mensalidade opcional a partir de ${mensalEmTexto(Math.min(...PRESENCA.pacotes.map((p) => p.mensal?.valor ?? Infinity)))}`,
      },
      { rotulo: "Para quem", valor: "Loja de bairro, pet shop, salão, clínica, oficina e outros negócios locais" },
    ],
    problema: {
      titulo: "O cliente procura e encontra o horário errado.",
      texto:
        "Perfil no Google com o horário antigo e sem foto, rede social parada há meses e um WhatsApp que ninguém sabe se atende. Quem procura desiste antes de chamar, e você nem fica sabendo.",
    },
    entregas: [
      {
        titulo: "Perfil da Empresa no Google",
        texto: "Configurado ou otimizado, com categorias, horário, fotos e chamada. A verificação depende do Google.",
      },
      {
        titulo: "Redes sociais",
        texto: "Uma ou duas redes organizadas, com descrição, destaques e link de contato.",
      },
      {
        titulo: "WhatsApp Business",
        texto: "Perfil, horário e mensagens de saudação e ausência, para quem chama saber que vai ser atendido.",
      },
      {
        titulo: "Avaliações no Google",
        texto: "Link direto e mensagem pronta para pedir a avaliação a quem comprou. Avaliação recente pesa na busca do bairro.",
      },
      {
        titulo: "Modelos de conteúdo",
        texto: "Modelos com a identidade da empresa, para publicar sem começar do zero.",
      },
      {
        titulo: "Calendário e campanhas",
        texto: "As datas e as épocas do ramo, com campanhas prontas, na Presença Estruturada.",
      },
    ],
    comoFunciona: [
      {
        titulo: "Diagnóstico",
        texto: "45 minutos com o fundador sobre os canais que pesam no seu ramo e o que está desatualizado.",
      },
      {
        titulo: "Organização",
        texto: "Perfis, informações, contatos e botões de chamada revisados em todos os canais.",
      },
      {
        titulo: "Modelos e calendário",
        texto: "Os modelos de publicação e, conforme o pacote, o calendário e a campanha de lançamento.",
      },
      {
        titulo: "Rotina, se quiser",
        texto: "A mensalidade opcional: atualizações nos canais ou o kit mensal de conteúdo.",
      },
    ],
    perguntas: [
      {
        pergunta: "Quanto custa?",
        resposta: `${listaDePrecos(PRESENCA)}. São preços de referência: o valor fechado sai em proposta.`,
      },
      {
        pergunta: "A mensalidade é obrigatória?",
        resposta:
          "Não. Dá para contratar só a implantação. A mensalidade entra quando você quer que a V2O5 mantenha os canais ou produza o conteúdo do mês.",
      },
      {
        pergunta: "Quantas publicações por mês?",
        resposta:
          "No kit da Presença Estruturada, quatro peças e uma campanha por mês. Nenhum pacote tem publicação ilimitada.",
      },
      {
        pergunta: "Vocês respondem aos comentários e às mensagens?",
        resposta:
          "A resposta a comentários e mensagens fica com a sua equipe. A V2O5 organiza os canais. Para o WhatsApp responder sozinho, existe o Atendimento com IA.",
      },
      {
        pergunta: "Vocês pedem as avaliações por mim?",
        resposta:
          "A V2O5 prepara o link direto e a mensagem, e a sua equipe manda para quem comprou. Avaliação comprada ou trocada por brinde vai contra as regras do Google.",
      },
      {
        pergunta: "A verba de anúncio está incluída?",
        resposta: "Não. Verba de anúncio, gravação presencial de fotos e vídeos e ferramentas pagas ficam fora dos pacotes.",
      },
      {
        pergunta: "E se eu precisar de um site?",
        resposta: "A Presença cuida dos canais que já existem. O site próprio entra em Sites & Integrações, contratado à parte.",
      },
    ],
    relacionadas: ["sites", "agente", "posvenda"],
  },
];

export function solucaoDa(rota: string): Solucao {
  const s = SOLUCOES.find((x) => x.rota === rota);
  if (!s) throw new Error(`Rota sem página de solução: ${rota}`);
  return s;
}

/** A mensagem do botão fixo de WhatsApp, por página de solução. */
export const mensagemDaSolucao = (s: Solucao) =>
  `Olá! Vi a página de ${capacidade(s.linha).nome} no ${MARCA_DO_SITE} e quero conversar sobre a minha empresa.`;
