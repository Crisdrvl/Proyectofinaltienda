const componentPath = "components";

export function setMenuState(button, navigation, isOpen) {
  button.setAttribute("aria-expanded", String(isOpen));
  navigation.dataset.open = String(isOpen);
}

export function initialiseMenu() {
  const button = document.querySelector("[data-menu-toggle]");
  const navigation = document.querySelector("[data-site-nav]");
  if (!button || !navigation) return;

  button.addEventListener("click", () => {
    setMenuState(button, navigation, button.getAttribute("aria-expanded") !== "true");
  });
  navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenuState(button, navigation, false)));
}

export async function loadComponent(target, name) {
  const response = await fetch(`${componentPath}/${name}.html`);
  if (!response.ok) throw new Error(`No se pudo cargar el componente ${name}.`);
  target.innerHTML = await response.text();
}

async function initialiseSharedComponents() {
  const targets = [...document.querySelectorAll("[data-component]")];
  await Promise.all(targets.map((target) => loadComponent(target, target.dataset.component)));
  initialiseMenu();
}

if (typeof document !== "undefined") {
  if (document.querySelector("[data-component]")) {
    initialiseSharedComponents().catch((error) => console.error(error));
  }
}
