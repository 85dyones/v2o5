import { cacheLife } from "next/cache";

/**
 * A hora que decide o que está no ar, guardada em cache por uma hora (perfil
 * `hours`). Com o `cacheComponents`, ler `new Date()` direto na renderização
 * trava a pré-renderização; lida aqui, a página segue estática e o Next a
 * refaz a cada hora. Assim um guia agendado entra no ar sozinho no dia
 * marcado, até uma hora depois da meia-noite, sem deploy.
 */
async function instanteDaPublicacao(): Promise<number> {
  "use cache";
  cacheLife("hours");
  return Date.now();
}

export async function horaDaPublicacao(): Promise<Date> {
  return new Date(await instanteDaPublicacao());
}

/** Em produção vale a data; nas prévias da Vercel aparece também o que ainda não está no ar. */
export function emProducao(): boolean {
  return process.env.VERCEL_ENV === "production";
}
