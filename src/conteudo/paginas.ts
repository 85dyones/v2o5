import type { Metadata } from "next";
import { POSTS } from "@/conteudo/blog";
import { GUIAS } from "@/conteudo/guias";

/**
 * O mapa de páginas do site (`memory/context/seo.md`), num lugar só.
 *
 * Daqui saem o `<title>`, a descrição e o canonical de cada página, o
 * `sitemap.xml` e as travas de `tests/paginas.test.ts` (título e descrição
 * únicos, canonical igual à rota). Página que ainda é só "em construção" fica
 * com `pronta: false`: sai do sitemap e leva `noindex` até ganhar conteúdo.
 *
 * `atualizadaEm` é a data da última mudança de conteúdo da página, à mão:
 * é o `lastModified` do sitemap e precisa dizer a verdade.
 */
export interface Pagina {
  rota: string;
  titulo: string;
  descricao: string;
  atualizadaEm: string;
  pronta: boolean;
}

export const TITULO_PADRAO = "V2O5 Vendas e Tecnologia | Digitalização para pequenos negócios";

export const PAGINAS: Pagina[] = [
  {
    rota: "/",
    titulo: TITULO_PADRAO,
    descricao:
      "Digitalização para pequenos negócios: presença no Google, sites com integração e atendimento com IA no WhatsApp, com preço de referência.",
    atualizadaEm: "2026-11-27",
    pronta: true,
  },
  {
    rota: "/agente-de-ia-para-whatsapp",
    titulo: "Chatbot com IA para WhatsApp: agente que atende",
    descricao:
      "Chatbot com IA no WhatsApp: um agente que responde na hora com as informações do seu negócio e chama a pessoa certa da equipe. Pacotes com preço de referência.",
    atualizadaEm: "2026-11-27",
    pronta: true,
  },
  {
    rota: "/automacao-com-ia",
    titulo: "Automação com IA para pequenos negócios",
    descricao:
      "O aviso e o pedido de avaliação que alguém manda à mão passam a sair sozinhos, ligados ao WhatsApp e ao sistema que você já usa. Recurso do Atendimento com IA.",
    atualizadaEm: "2026-11-27",
    pronta: true,
  },
  {
    rota: "/criacao-de-sites",
    titulo: "Criação de sites profissionais e integrações",
    descricao:
      "Site próprio para pequeno negócio, achado no Google e com o WhatsApp a um toque. Da landing page ao site ligado ao sistema que você já usa.",
    atualizadaEm: "2026-11-27",
    pronta: true,
  },
  {
    rota: "/crm-com-whatsapp",
    titulo: "CRM com WhatsApp integrado",
    descricao:
      "CRM simples com o WhatsApp dentro: cada cliente com a conversa e a origem num lugar só, e o aviso de quem chamar de volta. Recurso do Atendimento com IA.",
    atualizadaEm: "2026-11-27",
    pronta: true,
  },
  {
    rota: "/segmentos/revendas-de-veiculos",
    titulo: "Site e atendimento com IA para revendas de veículos",
    descricao:
      "Site ligado ao estoque do sistema da loja (Revenda Mais, Autoconf e outros) e agente de IA no WhatsApp que atende e passa o cliente ao CRM da loja.",
    atualizadaEm: "2026-11-27",
    pronta: true,
  },
  {
    rota: "/cases/motors-store",
    titulo: "Case Motors Store",
    descricao:
      "O que a V2O5 montou para a Motors Store, revenda de seminovos em Curitiba, e os números do sistema rodando, lidos no banco de dados da loja.",
    atualizadaEm: "2026-11-27",
    pronta: true,
  },
  {
    rota: "/cases/16-vara-civel",
    titulo: "Case 16ª Vara Cível",
    descricao:
      "A triagem automatizada do WhatsApp da serventia da 16ª Vara Cível de Curitiba: cada pedido separado por assunto e setor, com os dados preenchidos.",
    atualizadaEm: "2026-11-27",
    pronta: true,
  },
  {
    rota: "/presenca-digital-local",
    titulo: "Presença digital para negócios locais",
    descricao:
      "Perfil da Empresa no Google, redes sociais e WhatsApp Business organizados, com pedido de avaliação, modelos de conteúdo e rotina mensal opcional.",
    atualizadaEm: "2026-11-27",
    pronta: true,
  },
  {
    rota: "/continuidade",
    titulo: "Continuidade: manutenção e monitoramento",
    descricao:
      "Planos opcionais para manter e melhorar o que foi entregue: Cuidado Técnico, Integrações Monitoradas e Evolução Contínua, com horas e prazos escritos.",
    atualizadaEm: "2026-11-27",
    pronta: true,
  },
  {
    rota: "/precos",
    titulo: "Preços: três soluções e a continuidade",
    descricao:
      "Preços de referência de Presença Digital Local, Sites & Integrações, Atendimento com IA e dos planos de continuidade. Diagnóstico gratuito.",
    atualizadaEm: "2026-11-27",
    pronta: true,
  },
  {
    rota: "/sobre",
    titulo: "Sobre a V2O5: quem faz e como trabalha",
    descricao:
      "Dyones Oliveira, fundador da V2O5, ajuda pequenos negócios a serem achados no Google e a atenderem bem no WhatsApp. Como ele trabalha e os dois cases.",
    atualizadaEm: "2026-11-27",
    pronta: true,
  },
  {
    rota: "/diagnostico",
    titulo: "Diagnóstico gratuito",
    descricao:
      "Diagnóstico gratuito de 45 minutos com o fundador para ver onde o seu negócio perde cliente: no Google, no site ou no WhatsApp.",
    atualizadaEm: "2026-11-27",
    pronta: true,
  },
  {
    rota: "/diagnostico/recebido",
    titulo: "Pedido recebido",
    descricao: "Recebemos o seu pedido de diagnóstico. O que acontece agora e como a V2O5 entra em contato.",
    atualizadaEm: "2026-10-10",
    pronta: false,
  },
  {
    rota: "/guias",
    titulo: "Guias",
    descricao: "Guias práticos para quem vende pelo WhatsApp: como aparecer no Google e atender bem quem chega.",
    atualizadaEm: "2026-11-27",
    pronta: false,
  },
  // Um guia por rota (`guias.ts`, 01/12/2026); rascunho fica fora do índice.
  ...GUIAS.map((g) => ({ rota: g.rota, titulo: g.titulo, descricao: g.descricao, atualizadaEm: g.atualizadoEm, pronta: !g.rascunho })),
  // Um post por rota (`blog.ts`, 03/12/2026), com a mesma regra do rascunho.
  ...POSTS.map((p) => ({ rota: p.rota, titulo: p.titulo, descricao: p.descricao, atualizadaEm: p.atualizadoEm, pronta: !p.rascunho })),
  {
    rota: "/privacidade",
    titulo: "Política de privacidade",
    descricao:
      "Quais dados a V2O5 Vendas e Tecnologia coleta neste site, para quê, com quem compartilha, por quanto tempo guarda e como pedir acesso, correção ou exclusão.",
    atualizadaEm: "2026-11-27",
    pronta: true,
  },
];

/** O modelo do `<title>` das páginas internas (`app/layout.tsx`); a home usa o título inteiro. */
export const SUFIXO_DO_TITULO = " | V2O5 Vendas e Tecnologia";

/**
 * O título que o navegador mostra na rota, montado como o `metadataDa` e o
 * modelo do layout montam. A medição usa no `page_view` das trocas de rota,
 * que às vezes sai antes de o Next trocar o `<title>` (17/11/2026). Fora do
 * mapa de páginas, `null`.
 */
export function tituloDaRota(rota: string): string | null {
  const limpa = rota.length > 1 ? rota.replace(/\/+$/, "") : rota;
  const pagina = PAGINAS.find((p) => p.rota === limpa);
  if (!pagina) return null;
  return limpa === "/" ? pagina.titulo : `${pagina.titulo}${SUFIXO_DO_TITULO}`;
}

export function paginaDa(rota: string): Pagina {
  const pagina = PAGINAS.find((p) => p.rota === rota);
  if (!pagina) throw new Error(`Rota fora do mapa de páginas: ${rota}`);
  return pagina;
}

/** Bloco da marca (`design/marca/bloco-1080.png`), igual ao avatar das redes. */
const IMAGEM_SOCIAL = { url: "/opengraph-image.png", width: 1080, height: 1080, alt: "V2O5 Vendas e Tecnologia" };

/** `metadata` de uma página do mapa: título, descrição, canonical e robôs. */
export function metadataDa(rota: string): Metadata {
  const p = paginaDa(rota);
  return {
    // A home usa o título inteiro; as internas passam pelo modelo do layout.
    title: rota === "/" ? { absolute: p.titulo } : p.titulo,
    description: p.descricao,
    alternates: { canonical: rota },
    // O Next não herda `openGraph` do layout: cada página repete o bloco.
    openGraph: {
      type: "website",
      siteName: "V2O5 Vendas e Tecnologia",
      locale: "pt_BR",
      url: rota,
      title: p.titulo,
      description: p.descricao,
      images: [IMAGEM_SOCIAL],
    },
    twitter: { card: "summary", title: p.titulo, description: p.descricao, images: [IMAGEM_SOCIAL.url] },
    robots: p.pronta ? undefined : { index: false, follow: true },
  };
}
