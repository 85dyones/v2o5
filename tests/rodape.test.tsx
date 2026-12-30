// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import Rodape from "@/components/layout/Rodape";
import { organizacao } from "@/lib/schema";

afterEach(cleanup);

/** Quem visita vê os mesmos perfis que o schema declara ao Google (30/12/2026). */
it("o rodapé liga os perfis oficiais, os mesmos do sameAs", () => {
  render(<Rodape />);
  const links = ["Instagram", "LinkedIn"].map((nome) => screen.getByRole("link", { name: nome }).getAttribute("href"));
  expect(links).toEqual(organizacao().sameAs);
});
