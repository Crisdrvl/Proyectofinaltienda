export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validateContactForm({ name = "", email = "", message = "" }) {
  const errors = {};
  if (!name.trim()) errors.name = "Escribe tu nombre para poder atenderte.";
  if (!email.trim()) errors.email = "Escribe tu correo electrónico.";
  else if (!isValidEmail(email.trim())) errors.email = "Escribe un correo electrónico válido.";
  if (!message.trim()) errors.message = "Cuéntanos cómo podemos ayudarte.";
  return errors;
}

export function getContactFormData(form) {
  return Object.fromEntries(new FormData(form).entries());
}

export function showValidationErrors(form, errors) {
  ["name", "email", "message"].forEach((fieldName) => {
    const field = form.elements.namedItem(fieldName);
    const error = form.querySelector(`#${fieldName}-error`);
    const message = errors[fieldName] || "";
    field.setAttribute("aria-invalid", String(Boolean(message)));
    error.textContent = message;
  });
}

function fillProductQuery(form) {
  const product = new URLSearchParams(window.location.search).get("producto");
  if (!product || form.elements.message.value.trim()) return;
  form.elements.message.value = `Quiero consultar disponibilidad y características de: ${product}.`;
}

function initialiseContactForm() {
  const form = document.querySelector("#contact-form");
  const status = document.querySelector("#form-status");
  if (!form || !status) return;
  fillProductQuery(form);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const errors = validateContactForm(getContactFormData(form));
    showValidationErrors(form, errors);
    if (Object.keys(errors).length) {
      status.dataset.state = "error";
      status.textContent = "Revisa los campos señalados para enviar tu consulta.";
      return;
    }
    status.dataset.state = "success";
    status.textContent = "Consulta preparada. Nuestro equipo te responderá pronto.";
    form.reset();
  });
}

if (typeof document !== "undefined") initialiseContactForm();
