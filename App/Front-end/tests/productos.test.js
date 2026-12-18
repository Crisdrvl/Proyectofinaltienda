import { describe, expect, it } from "vitest";
import "../assets/scripts/productos.js";

const { filterProducts, formatPrice, products, renderProducts } = globalThis.TechStoreCatalog;

describe("catálogo de productos", () => {
  it("filtra por categoría sin modificar el catálogo original", () => {
    const originalLength = products.length;
    const computers = filterProducts(products, "computadores");
    expect(computers).toHaveLength(2);
    expect(computers.every((product) => product.category === "computadores")).toBe(true);
    expect(products).toHaveLength(originalLength);
  });

  it("devuelve una copia completa al elegir todos", () => {
    const allProducts = filterProducts(products);
    expect(allProducts).toHaveLength(products.length);
    expect(allProducts).not.toBe(products);
  });

  it("formatea el precio en pesos colombianos", () => {
    const formattedPrice = formatPrice(2499000);
    expect(formattedPrice).toContain("2.499.000");
    expect(formattedPrice).toContain("$");
  });

  it("muestra un estado vacío si no hay productos", () => {
    const container = document.createElement("div");
    renderProducts([], container);
    expect(container.querySelector(".empty-state").textContent).toContain("No encontramos productos");
  });
});
