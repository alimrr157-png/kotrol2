// ==================== 1. Извлечение чисел из строки ====================
function extractNumbers(str) {
  const matches = str.match(/\d/g);
  return matches ? matches.map(Number) : [];
}

console.log("Задание 1:", extractNumbers("a1fg5hj6")); // [1, 5, 6]


// ==================== 2. Фибоначчи рекурсией до 144 (раз в 1 сек) ====================
function printFibonacciDelayed(prev = 0, curr = 1) {
  if (prev > 144) return;
  console.log("Задание 2 (Фибоначчи):", prev);

  setTimeout(() => {
    printFibonacciDelayed(curr, prev + curr);
  }, 1000);
}

printFibonacciDelayed();


// ==================== 3. Запрос на FakeStoreAPI и вывод title ====================
async function fetchProductTitles() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    if (!response.ok) {
      throw new Error("Ошибка HTTP: " + response.status);
    }

    const data = await response.json();
    const titles = data.map((product) => product.title);
    console.log("Задание 3 (titles):", titles);
  } catch (error) {
    console.error("Задание 3 ошибка:", error);
  }
}

fetchProductTitles();


// ==================== 4. Делегирование событий для смены фона ====================
const colorButtonsContainer = document.getElementById("color-buttons");

if (colorButtonsContainer) {
  colorButtonsContainer.addEventListener("click", (event) => {
    if (event.target.tagName === "BUTTON") {
      document.body.style.backgroundColor = event.target.textContent.trim();
    }
  });
}


// ==================== 5. Меню и подсветка активного пункта ====================
const menuToggleBtn = document.getElementById("menu-toggle-btn");
const navMenu = document.getElementById("nav-menu");
const menuItems = document.querySelectorAll(".menu-item");

if (menuToggleBtn && navMenu) {
  menuToggleBtn.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });
}

menuItems.forEach((item) => {
  item.addEventListener("click", () => {
    menuItems.forEach((el) => el.classList.remove("active"));
    item.classList.add("active");
  });
});


// ==================== 6. Счётчик от 0 до 100 (каждую мс) ====================
const counterEl = document.getElementById("counter");
let count = 0;

if (counterEl) {
  counterEl.textContent = count;

  const timerId = setInterval(() => {
    if (count >= 100) {
      clearInterval(timerId);
      return;
    }
    count += 1;
    counterEl.textContent = count;
  }, 1);
}


// ==================== 7. Товары из products.json (inStock: true) ====================
const productsList = document.getElementById("products-list");

async function loadLocalProducts() {
  if (!productsList) return;

  try {
    const response = await fetch("./products.json");
    if (!response.ok) {
      throw new Error("Не удалось загрузить products.json");
    }

    const products = await response.json();
    const availableProducts = products.filter((item) => item.inStock === true);

    productsList.innerHTML = "";
    availableProducts.forEach((product) => {
      const card = document.createElement("div");
      card.className = "product-card";
      card.innerHTML = `
        <h3>${product.name}</h3>
        <p>Цена: ${product.price} сом</p>
      `;
      productsList.appendChild(card);
    });
  } catch (error) {
    console.error("Задание 7 ошибка:", error);
    productsList.innerHTML = "<p>Ошибка загрузки товаров</p>";
  }
}

loadLocalProducts();


// ==================== 8. FakeStoreAPI + кнопка «Загрузить» + поиск ====================
const loadBtn = document.getElementById("load-btn");
const searchInput = document.getElementById("search-input");
const apiProductsContainer = document.getElementById("api-products");

let allApiProducts = [];

function renderApiProducts(items) {
  if (!apiProductsContainer) return;
  apiProductsContainer.innerHTML = "";

  items.forEach((item) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <h3>${item.title}</h3>
      <p>Цена: $${item.price}</p>
      <div class="rating">Рейтинг: ${item.rating?.rate ?? "-"} (${item.rating?.count ?? 0})</div>
    `;
    apiProductsContainer.appendChild(card);
  });
}

if (loadBtn) {
  loadBtn.addEventListener("click", async () => {
    try {
      apiProductsContainer.innerHTML = "<p>Загрузка...</p>";
      const response = await fetch("https://fakestoreapi.com/products");
      if (!response.ok) {
        throw new Error("Ошибка запроса к API");
      }

      allApiProducts = await response.json();
      renderApiProducts(allApiProducts);
    } catch (error) {
      console.error("Задание 8 ошибка:", error);
      apiProductsContainer.innerHTML = "<p>Не удалось загрузить товары</p>";
    }
  });
}

if (searchInput) {
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    const filtered = allApiProducts.filter((item) =>
      item.title.toLowerCase().includes(query)
    );
    renderApiProducts(filtered);
  });
}