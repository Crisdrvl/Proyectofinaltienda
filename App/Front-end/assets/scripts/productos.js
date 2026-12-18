const products = [
  { id: "computadores", category: "computadores", categoryLabel: "Computadores", name: "Portátil Nova 14", price: 2499000, description: "Pantalla de 14 pulgadas, memoria de 16 GB y almacenamiento SSD para tus proyectos.", image: "assets/images/portatil.svg" },
  { id: "portatil-orbit-15", category: "computadores", categoryLabel: "Computadores", name: "Portátil Orbit 15", price: 3199000, description: "Potencia adicional para edición, multitarea y jornadas largas.", image: "assets/images/Portatilv1.png" },
  { id: "celulares", category: "celulares", categoryLabel: "Celulares", name: "Móvil Pulse 5G", price: 1599000, description: "Una cámara versátil, batería duradera y conexión rápida para cada día.", image: "assets/images/celular.svg" },
  { id: "movil-focus-pro", category: "celulares", categoryLabel: "Celulares", name: "Móvil Focus Pro", price: 2299000, description: "Pantalla nítida y rendimiento fluido para fotos, video y trabajo móvil.", image: "assets/images/Portatil_titanum.webp" },
  { id: "audio", category: "audio", categoryLabel: "Audio", name: "Audífonos Onda", price: 289900, description: "Diseño liviano y sonido balanceado para llamadas y música.", image: "assets/images/audifonos.svg" },
  { id: "audifonos-silencio", category: "audio", categoryLabel: "Audio", name: "Audífonos Silencio", price: 489900, description: "Cancelación de ruido para concentrarte en lo que quieres escuchar.", image: "assets/images/audifonos.svg" }
];

function filterProducts(items, category = "todos") {
  return category === "todos" ? [...items] : items.filter((product) => product.category === category);
}

function formatPrice(price) {
  return new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(price);
}

function createProductCard(product) {
  const article = document.createElement("article");
  article.className = "product-card";
  article.id = product.id;
  article.innerHTML = `
    <img class="product-card__image" src="${product.image}" alt="Ilustración de ${product.name}" width="480" height="300">
    <div class="product-card__body">
      <p class="product-card__category">${product.categoryLabel}</p>
      <h3 class="product-card__title">${product.name}</h3>
      <p class="product-card__description">${product.description}</p>
      <p class="product-card__price">${formatPrice(product.price)}</p>
      <a class="button button--primary" href="contacto.html?producto=${encodeURIComponent(product.name)}">Consultar producto</a>
    </div>`;
  return article;
}

function renderProducts(items, container) {
  container.replaceChildren();
  if (!items.length) {
    const message = document.createElement("p");
    message.className = "empty-state";
    message.textContent = "No encontramos productos en esta categoría.";
    container.append(message);
    return;
  }
  items.forEach((product) => container.append(createProductCard(product)));
}

function initialiseCatalog() {
  const list = document.querySelector("#product-list");
  const count = document.querySelector("#product-count");
  const filters = [...document.querySelectorAll("[data-category]")];
  if (!list || !count || !filters.length) return;

  const update = (category) => {
    const visibleProducts = filterProducts(products, category);
    renderProducts(visibleProducts, list);
    count.textContent = `${visibleProducts.length} productos disponibles`;
    filters.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.category === category)));
  };
  filters.forEach((button) => button.addEventListener("click", () => update(button.dataset.category)));
  update("todos");
}

if (typeof document !== "undefined") initialiseCatalog();

globalThis.TechStoreCatalog = { products, filterProducts, formatPrice, createProductCard, renderProducts };
