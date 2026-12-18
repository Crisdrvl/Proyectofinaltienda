import { beforeEach, describe, expect, it } from "vitest";
import { initialiseMenu, setMenuState } from "../assets/scripts/main.js";

describe("menú de navegación", () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <button data-menu-toggle aria-expanded="false" aria-controls="site-navigation">Menú</button>
      <nav id="site-navigation" data-site-nav data-open="false"><a href="productos.html">Productos</a></nav>`;
  });

  it("actualiza los atributos al cambiar el estado", () => {
    const button = document.querySelector("[data-menu-toggle]");
    const navigation = document.querySelector("[data-site-nav]");
    setMenuState(button, navigation, true);
    expect(button.getAttribute("aria-expanded")).toBe("true");
    expect(navigation.dataset.open).toBe("true");
  });

  it("abre el menú y lo cierra al seleccionar un enlace", () => {
    initialiseMenu();
    document.querySelector("[data-menu-toggle]").click();
    expect(document.querySelector("[data-site-nav]").dataset.open).toBe("true");
    document.querySelector("[data-site-nav] a").click();
    expect(document.querySelector("[data-menu-toggle]").getAttribute("aria-expanded")).toBe("false");
  });
});
