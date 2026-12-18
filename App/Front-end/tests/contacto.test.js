import { describe, expect, it } from "vitest";
import { isValidEmail, validateContactForm } from "../assets/scripts/contacto.js";

describe("validación de contacto", () => {
  it("rechaza los campos vacíos", () => {
    expect(validateContactForm({})).toEqual({
      name: "Escribe tu nombre para poder atenderte.",
      email: "Escribe tu correo electrónico.",
      message: "Cuéntanos cómo podemos ayudarte."
    });
  });

  it("rechaza un correo con formato inválido", () => {
    expect(isValidEmail("nombre-invalido")).toBe(false);
    expect(validateContactForm({ name: "Ana", email: "nombre-invalido", message: "Quiero consultar un portátil" }).email).toBe("Escribe un correo electrónico válido.");
  });

  it("acepta datos válidos", () => {
    expect(isValidEmail("ana@ejemplo.co")).toBe(true);
    expect(validateContactForm({ name: "Ana", email: "ana@ejemplo.co", message: "Quiero consultar un portátil" })).toEqual({});
  });
});
