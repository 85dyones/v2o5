/**
 * Quando um guia ou post entra no ar (15/12/2026). O Dyones aprova o texto
 * (`rascunho: false`) e marca o dia (`publicadoEm`); o texto só aparece em
 * produção a partir da meia-noite desse dia, no horário de Brasília, sem
 * deploy no dia (`hora-da-publicacao.ts`). Sem data, não entra.
 */
export interface Publicavel {
  rascunho: boolean;
  publicadoEm: string | null;
}

/** Meia-noite de Brasília do dia `AAAA-MM-DD`. */
export function inicioDoDia(data: string): Date {
  return new Date(`${data}T00:00:00-03:00`);
}

/** Aprovado e com o dia já chegado. */
export function estaNoAr(item: Publicavel, agora: Date): boolean {
  return !item.rascunho && item.publicadoEm !== null && inicioDoDia(item.publicadoEm) <= agora;
}

/** Aprovado e com dia marcado, mas o dia ainda não chegou. */
export function estaAgendado(item: Publicavel, agora: Date): boolean {
  return !item.rascunho && item.publicadoEm !== null && !estaNoAr(item, agora);
}

/**
 * O que um índice (`/guias`, `/blog`) lista: em produção, só o que está no
 * ar; nas prévias da Vercel, tudo o que já foi aprovado, agendado ou não,
 * para o Dyones ver o índice antes do dia.
 */
export function listaveis<T extends Publicavel>(itens: T[], agora: Date, producao: boolean): T[] {
  return itens.filter((i) => (producao ? estaNoAr(i, agora) : !i.rascunho));
}

/** O primeiro dia marcado entre os aprovados; `undefined` se nenhum tem dia. */
export function primeiroDia(itens: Publicavel[]): string | undefined {
  return itens
    .filter((i) => !i.rascunho && i.publicadoEm !== null)
    .map((i) => i.publicadoEm as string)
    .sort()[0];
}
