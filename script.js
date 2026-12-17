const menuData = [
  {
    id: "combos",
    label: "Combos",
    icon: "🔥",
    title: "Combos Sorpresa y Mega",
    note: "¡Ahorra y disfruta más! Pregunta por disponibilidad del día.",
    items: [
      {
        name: "Combo Doble Hawaiano",
        price: "$80",
        desc: "2 Hot Dog's Hawaianos.",
        icon: "✨",
        featured: true,
        img: "Imágenes/combo4.jpg"
      },
      {
        name: "Combo Burger Feria",
        price: "$85",
        desc: "1 Hamburguesa Clasica + 1 Banderilla de feria con sus aderesos a gusto.",
        icon: "✨",
        img: "Imágenes/combo2.jpg"
      },
      {
        name: "Combo Mega Pareja",
        price: "$90",
        desc: "1 Hamburguesa Hawaiana + 1 Hot Dog Clasico.",
        icon: "✨",
        img: "Imágenes/combo1.jpg"
      },
      {
        name: "Combo Doble Crunch",
        price: "$99",
        desc: "2 Hamburguesas Clasicas.",
        icon: "✨",
        img: "Imágenes/combo3.jpg"
      },
      {
        name: "Combo Burger con Papas",
        price: "$110",
        desc: "1 Hamburguesa Hawaiana + Papas a la Francesa.",
        icon: "✨",
        img: "Imágenes/combo6.jpg"
      },
      {
        name: "Combo Para Dos",
        price: "$105",
        desc: "2 hot Dog's Clasicos + Nachos.",
        icon: "✨",
        img: "Imágenes/mega1.jpg"
      },
      {
        name: "Combo Antojo Callejero",
        price: "$100",
        desc: "1 Chicharrin de Pollo + 1 Super Nachos .",
        icon: "✨",
        img: "Imágenes/mega5.jpg"
      },
      {
        name: "Combo Explosivo Doble",
        price: "$120",
        desc: "1 Hamburguesa Explosiva + 1 Hot Dog Explosivo.",
        icon: "✨",
        img: "Imágenes/mega6.jpg"
      },
      {
        name: "Combo Cruch Explosivo",
        price: "$120",
        desc: "1 Chicharrin de pollo + 1 Banderilla + 1 Nachos.",
        icon: "✨",
        img: "Imágenes/mega4.jpg"
      },
      {
        name: "Combo Pareja Crunch",
        price: "$155",
        desc: "2 Hamburguesas Clasicas + Papas a la Francesa.",
        icon: "✨",
        img: "Imágenes/mega2.jpg"
      }
    ]
  },
  {
    id: "antojitos",
    label: "Antojitos",
    icon: "🍔",
    title: "Hamburguesas, Hot Dogs y Banderillas",
    extra: "🍟 ¡Hazlo combo! Suma papas a la francesa por +$15",
    items: [
      {
        name: "Hamburguesa Clásica",
        price: "$55",
        desc: "Capa de mayonesa, lechuga china, carne, queso amarillo, jitomate y cebolla.",
        icon: "🍔",
        img: ""
      },
      {
        name: "Hamburguesa Hawaiana",
        price: "$65",
        desc: "Capa de mayonesa, carne, queso gratinado, jamón frito, piña, jitomate y cebolla.",
        icon: "🍔",
        img: ""
      },
      {
        name: "Hamburguesa Explosiva",
        price: "$75",
        badge: "Súper completa",
        featured: true,
        desc: "Capa de mayonesa, lechuga china, carne, salchicha, jamón frito, tocino, queso amarillo, jitomate y cebolla.",
        icon: "🍔",
        img: ""
      },
      {
        name: "Hot Dog Sencillo",
        price: "$35",
        desc: "Salchicha de pavo, jitomate, cebolla y aderezos.",
        icon: "🌭",
        img: ""
      },
      {
        name: "Hot Dog Hawaiano",
        price: "$45",
        desc: "Salchicha de pavo, jamón frito, queso gratinado, piña, jitomate, cebolla y aderezos.",
        icon: "🌭",
        img: ""
      },
      {
        name: "Hot Dog Explosivo",
        price: "$55",
        desc: "Salchicha de pavo, jamón frito, tocino, queso gratinado, jitomate, cebolla y aderezos.",
        icon: "🌭",
        img: ""
      },
      {
        name: "Banderillas Clásicas de la Feria",
        price: "$40",
        desc: "Crujientes salchichas de pavo en brocheta, capeadas con masa dulce secreta y fritas al momento. Con cátsup y mostaza.",
        icon: "🍢",
        img: ""
      }
    ]
  },
  {
    id: "papas-nachos",
    label: "Papas & Nachos",
    icon: "🍟",
    title: "Papas, Nachos y Botanas",
    items: [
      {
        name: "Papas a la Francesa",
        price: "$55",
        desc: "Cátsup, mayonesa, queso amarillo y salsa.",
        icon: "🍟",
        img: ""
      },
      {
        name: "Nachos",
        price: "$45",
        desc: "Frijoles, queso amarillo y rajas.",
        icon: "🧀",
        img: ""
      },
      {
        name: "Súper Nachos",
        price: "$65",
        badge: "Para compartir",
        desc: "Hojuela, frijoles, queso amarillo, carne asada, cebolla, jitomate y rajas.",
        icon: "🧀",
        img: ""
      },
      {
        name: "Maruchan Preparada",
        price: "$35",
        desc: "Preparada con limón, sal y salsa.",
        icon: "🍜",
        img: ""
      },
      {
        name: "Chicharrines de Pollo",
        price: "$45",
        desc: "Preparados con mayonesa, lechuga, pollo, jitomate, aguacate, crema, queso y salsa.",
        icon: "🥗",
        img: ""
      }
    ]
  },
  {
    id: "crepas-waffles",
    label: "Crepas & Waffles",
    icon: "🧇",
    title: "Crepas, Waffles y Mini Hotcakes",
    extra: "✨ Topping a elegir: Azúcar glass, chispas de chocolate, nuez o granola",
    items: [
      {
        name: "Crepa Clásica",
        price: "$35",
        desc: "1 ingrediente a elegir: Lechera, mermelada o miel. (+$10 con fruta).",
        icon: "🥞",
        img: ""
      },
      {
        name: "Crepa Favorita",
        price: "$45",
        desc: "2 ingredientes a elegir: Cajeta, Nutella, mermelada, Lechera, miel o Hershey's. (+$10 con fruta).",
        icon: "🥞",
        img: ""
      },
      {
        name: "Crepa Tentación",
        price: "$65",
        badge: "Recomendada",
        desc: "3 ingredientes a elegir: Queso Philadelphia, Nutella, cajeta, dulce de leche, mermelada, Lechera, miel o Hershey's. (+$10 con fruta).",
        icon: "🥞",
        img: ""
      },
      {
        name: "Crepa Hawaiana",
        price: "$65",
        desc: "Salada: Queso gratinado, jamón de pavo y piña.",
        icon: "🍍",
        img: ""
      },
      {
        name: "Waffle Sencillo",
        price: "$40",
        desc: "2 piezas + 2 ingredientes a elegir: Lechera, mermelada, Nutella, cajeta o miel.",
        icon: "🧇",
        img: ""
      },
      {
        name: "Waffle Especial",
        price: "$75",
        desc: "2 piezas con una bola de helado, fruta y un topping a elegir.",
        icon: "🧇",
        img: ""
      },
      {
        name: "Mini Hotcakes (Paquetito)",
        price: "$65",
        desc: "10 piezas + 2 dulces a elegir (mermelada, Lechera, Nutella, Hershey's) + fruta a elegir.",
        icon: "🥞",
        img: ""
      }
    ]
  },
  {
    id: "postres",
    label: "Postres",
    icon: "🍰",
    title: "Postres",
    items: [
      {
        name: "Cheesecake de Fresa",
        price: "$35",
        desc: "Base de galleta con relleno de queso crema, fresa y chantilly.",
        icon: "🍰",
        img: ""
      },
      {
        name: "Cheesecake de Zarzamora",
        price: "$35",
        desc: "Base de galleta con relleno de queso crema, zarzamora y chantilly.",
        icon: "🍰",
        img: ""
      },
      {
        name: "Pay de Limón",
        price: "$40",
        desc: "Base de galleta, relleno cremoso de limón decorado con durazno.",
        icon: "🍋",
        img: ""
      },
      {
        name: "Ensalada de Manzana",
        price: "$30",
        desc: "Trozos de manzana con mezcla cremosa, nuez y zanahoria.",
        icon: "🍎",
        img: ""
      },
      {
        name: "Fresas con Crema",
        price: "$35",
        desc: "Envase de crema con fresas frescas.",
        icon: "🍓",
        img: ""
      },
      {
        name: "Plátanos Fritos",
        price: "$40",
        desc: "Plátanos sencillos con crema y Lechera.",
        icon: "🍌",
        img: ""
      },
      {
        name: "Súper Plátanos",
        price: "$60",
        desc: "Plátanos con Lechera, crema, un dulce, un topping y galleta.",
        icon: "🍌",
        img: ""
      }
    ]
  },
  {
    id: "bebidas",
    label: "Bebidas",
    icon: "🥤",
    title: "Bebidas",
    note: "Apartado especial de bebidas",
    items: [
      {
        name: "Ponche Chico (14 oz)",
        price: "$35",
        desc: "Ponche de jamaica con trozos de caña, manzana y tejocote.",
        icon: "🥤",
        img: ""
      },
      {
        name: "Ponche Grande (32 oz)",
        price: "$60",
        desc: "Ponche de jamaica con trozos de caña, manzana y tejocote.",
        icon: "🥤",
        img: ""
      }
    ]
  },
  {
    id: "cafe-te",
    label: "Café & Té",
    icon: "☕",
    title: "Café y Té",
    items: [
      { name: "Americano", price: "$30", desc: "Café caliente recién hecho.", icon: "☕", img: "" },
      { name: "Cremoso", price: "$45", desc: "Café especial, crema y leche.", icon: "☕", img: "" },
      { name: "Lechero", price: "$45", desc: "Café especial y un toque de leche evaporada.", icon: "☕", img: "" },
      { name: "Capuchino", price: "$55", desc: "Clásico y espumoso.", icon: "☕", img: "" },
      { name: "Capuchino Vainilla", price: "$55", desc: "Café especial cremoso con un toque de vainilla.", icon: "☕", img: "" },
      { name: "Moka", price: "$55", desc: "Café especial cremoso con un toque de chocolate.", icon: "☕", img: "" },
      { name: "Carlos V", price: "$65", desc: "Café especial cremoso, leche evaporada y chocolate Carlos V.", icon: "🍫", img: "" },
      { name: "Mazapán", price: "$65", desc: "Café especial cremoso, leche evaporada y mazapán.", icon: "☕", img: "" },
      { name: "Cremino", price: "$65", desc: "Café especial cremoso, leche evaporada y dulce Cremino.", icon: "☕", img: "" },
      { name: "Hershey's", price: "$65", desc: "Café especial cremoso, leche y chocolate Hershey's.", icon: "🍫", img: "" },
      { name: "Avellana", price: "$65", desc: "Café especial cremoso, leche evaporada y avellana.", icon: "☕", img: "" },
      { name: "Té de Limón", price: "$25", desc: "Infusión caliente.", icon: "🫖", img: "" },
      { name: "Té de Manzanilla", price: "$25", desc: "Infusión caliente.", icon: "🫖", img: "" },
      { name: "Té de Mango Kiwi", price: "$30", desc: "Infusión frutal caliente.", icon: "🫖", img: "" },
      { name: "Té de Frutos Rojos", price: "$30", desc: "Infusión frutal caliente.", icon: "🫖", img: "" },
      { name: "Té Digestivo", price: "$30", desc: "Infusión caliente.", icon: "🫖", img: "" }
    ]
  }
];

const nav = document.getElementById("categoriesNav");
const container = document.getElementById("menuContainer");
let selectedCategoryId = null;

function renderNav() {
  nav.className = `categories-nav ${selectedCategoryId ? "mode-bar" : "mode-grid"}`;
  nav.innerHTML = "";

  menuData.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = `cat-btn ${cat.id === selectedCategoryId ? "active" : ""}`;
    btn.innerHTML = `<span class="icon">${cat.icon}</span><span>${cat.label}</span>`;
    btn.onclick = () => selectCategory(cat.id);
    nav.appendChild(btn);
  });
}

function selectCategory(categoryId) {
  selectedCategoryId = categoryId;
  renderNav();

  const cat = menuData.find((c) => c.id === categoryId);
  if (!cat) return;

  container.classList.remove("hidden");
  container.style.display = "flex";

  const extraHtml = cat.extra ? `<div class="extra-banner">${cat.extra}</div>` : "";
  const noteHtml = cat.note ? `<p class="section-note">${cat.note}</p>` : "";
  const isCombo = cat.id === "combos";

  const itemsHtml = cat.items
    .map((item) => {
      const media = item.img
        ? `<img src="${item.img}" alt="${item.name}" loading="lazy" onerror="this.style.display='none'; this.parentElement.textContent='${item.icon}';" />`
        : item.icon;
      const badge = item.badge ? `<span class="badge">${item.badge}</span>` : "";

      return `
        <article class="card ${item.featured ? "featured" : ""} ${isCombo ? "combo-card" : ""}">
          <div class="card-icon">${media}</div>
          <div class="card-body">
            <div class="card-top">
              <h3 class="card-title">${item.name}</h3>
              <span class="card-price">${item.price}</span>
            </div>
            ${badge}
            <p class="card-desc">${item.desc}</p>
          </div>
        </article>
      `;
    })
    .join("");

  container.innerHTML = `
    <section>
      <div class="section-header">
        <div class="section-top-row">
          <h2 class="section-title">${cat.icon} ${cat.title}</h2>
          <button type="button" class="back-grid-btn" id="backGridBtn">⊞ Todos los cuadros</button>
        </div>
        ${noteHtml}
        ${extraHtml}
      </div>
      <div class="items-list">${itemsHtml}</div>
    </section>
  `;

  const backBtn = document.getElementById("backGridBtn");
  if (backBtn) {
    backBtn.onclick = () => {
      selectedCategoryId = null;
      container.classList.add("hidden");
      container.style.display = "none";
      container.innerHTML = "";
      renderNav();
    };
  }
}

// Al entrar se muestran solo los cuadros de categorías
container.classList.add("hidden");
container.style.display = "none";
renderNav();
