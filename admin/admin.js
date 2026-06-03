const state = {
  data: null,
  activeTab: "cars",
  selectedCarId: null,
};

const titles = {
  cars: "Автомобили",
  site: "Главная",
  directions: "Направления",
  faq: "FAQ",
  contacts: "Контакты",
};

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

function uid(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}

function request(path, options = {}) {
  return fetch(path, {
    credentials: "same-origin",
    headers: options.body instanceof FormData ? undefined : { "Content-Type": "application/json" },
    ...options,
  }).then(async (response) => {
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || "Ошибка запроса");
    return payload;
  });
}

function setStatus(message, isError = false) {
  const node = $("[data-save-status]");
  if (!node) return;
  node.textContent = message;
  node.style.color = isError ? "#ff9999" : "var(--gold)";
  if (message) window.setTimeout(() => (node.textContent = ""), 5000);
}

function textValue(value) {
  return value === null || value === undefined ? "" : String(value);
}

function escapeHtml(value) {
  return textValue(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function linesToArray(value) {
  return String(value || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function arrayToLines(value) {
  return Array.isArray(value) ? value.join("\n") : "";
}

function assetSrc(path) {
  if (!path) return "";
  if (/^(https?:|data:|blob:)/.test(path)) return path;
  return path.startsWith("/") ? path : `/${path}`;
}

function field(name, label, value = "", options = {}) {
  const tag = options.type === "textarea" ? "textarea" : options.type === "select" ? "select" : "input";
  const classes = options.wide ? "field-wide" : "";
  if (tag === "textarea") {
    return `<label class="${classes}"><span>${escapeHtml(label)}</span><textarea name="${escapeHtml(name)}" rows="${options.rows || 4}">${escapeHtml(value)}</textarea></label>`;
  }
  if (tag === "select") {
    const choices = options.choices || [];
    return `
      <label class="${classes}">
        <span>${escapeHtml(label)}</span>
        <select name="${escapeHtml(name)}">
          ${choices.map((item) => `<option value="${escapeHtml(item.value)}" ${String(item.value) === String(value) ? "selected" : ""}>${escapeHtml(item.label)}</option>`).join("")}
        </select>
      </label>
    `;
  }
  return `<label class="${classes}"><span>${escapeHtml(label)}</span><input name="${escapeHtml(name)}" type="${options.inputType || "text"}" value="${escapeHtml(value)}" ${options.required ? "required" : ""} /></label>`;
}

function checkbox(name, label, checked) {
  return `<label class="check-row"><input name="${escapeHtml(name)}" type="checkbox" ${checked ? "checked" : ""} /> ${escapeHtml(label)}</label>`;
}

async function checkSession() {
  const session = await request("/api/admin/me");
  if (session.isAdmin) {
    await loadData();
    showWorkspace();
  } else {
    showLogin();
  }
}

function showLogin() {
  $("[data-login-panel]")?.classList.remove("is-hidden");
  $("[data-workspace]")?.classList.add("is-hidden");
}

function showWorkspace() {
  $("[data-login-panel]")?.classList.add("is-hidden");
  $("[data-workspace]")?.classList.remove("is-hidden");
  renderAll();
}

async function loadData() {
  state.data = await request("/api/admin/data");
  state.selectedCarId = state.data.cars[0]?.id || null;
}

function renderAll() {
  renderTabs();
  renderCars();
  renderSite();
  renderDirections();
  renderFaq();
  renderContacts();
}

function renderTabs() {
  $$("[data-tab]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.tab === state.activeTab);
  });
  $$("[data-panel]").forEach((panel) => {
    panel.classList.toggle("is-hidden", panel.dataset.panel !== state.activeTab);
  });
  const title = $("[data-section-title]");
  if (title) title.textContent = titles[state.activeTab] || "";
}

function selectedCar() {
  return state.data.cars.find((car) => car.id === state.selectedCarId) || state.data.cars[0] || null;
}

function renderCars() {
  const list = $("[data-car-list]");
  const form = $("[data-car-form]");
  if (!list || !form || !state.data) return;

  if (!state.data.cars.some((car) => car.id === state.selectedCarId)) {
    state.selectedCarId = state.data.cars[0]?.id || null;
  }

  list.innerHTML = state.data.cars
    .map((car) => `
      <button class="item-button ${car.id === state.selectedCarId ? "is-active" : ""}" type="button" data-select-car="${escapeHtml(car.id)}">
        <strong>${escapeHtml(car.name || "Без названия")}</strong>
        <span>${escapeHtml(car.className || car.classKey || "Класс не указан")} · ${car.isVisible === false ? "скрыта" : "видна"}</span>
      </button>
    `)
    .join("");

  const car = selectedCar();
  if (!car) {
    form.innerHTML = `<p>Добавьте первый автомобиль.</p>`;
    return;
  }

  form.innerHTML = `
    ${field("id", "ID", car.id, { required: true })}
    ${field("name", "Название", car.name, { required: true })}
    ${field("className", "Класс на сайте", car.className)}
    ${field("classKey", "Ключ класса", car.classKey, {
      type: "select",
      choices: [
        { value: "suv", label: "SUV" },
        { value: "convertible", label: "Кабриолет" },
        { value: "sedan", label: "Седан" },
        { value: "economy", label: "Эконом" },
        { value: "4x4", label: "4x4" },
      ],
    })}
    ${field("year", "Год", car.year, { inputType: "number" })}
    ${field("pricePerDay", "Цена за сутки", car.pricePerDay, { inputType: "number" })}
    ${field("priceFrom4Days", "Цена от 4 дней", car.priceFrom4Days, { inputType: "number" })}
    ${field("currency", "Валюта", car.currency || "$")}
    ${field("priceNote", "Заметка о цене RU", car.priceNote)}
    ${field("priceNoteEn", "Заметка о цене EN", car.priceNoteEn)}
    ${field("transmission", "Коробка", car.transmission)}
    ${field("engine", "Двигатель", car.engine)}
    ${field("fuel", "Топливо", car.fuel)}
    ${field("fuelKey", "Ключ топлива", car.fuelKey, {
      type: "select",
      choices: [
        { value: "petrol", label: "Бензин" },
        { value: "diesel", label: "Дизель" },
        { value: "hybrid", label: "Гибрид" },
        { value: "electric", label: "Электро" },
      ],
    })}
    ${field("seats", "Мест", car.seats, { inputType: "number" })}
    ${field("climate", "Климат", car.climate)}
    ${field("badge", "Бейдж", car.badge, {
      type: "select",
      choices: [
        { value: "blue", label: "Синий" },
        { value: "gold", label: "Золотой" },
        { value: "dark", label: "Темный" },
        { value: "neutral", label: "Нейтральный" },
      ],
    })}
    ${checkbox("isVisible", "Показывать в каталоге", car.isVisible !== false)}
    ${field("description", "Описание", car.description, { type: "textarea", wide: true })}
    ${field("features", "Характеристики, каждая с новой строки", arrayToLines(car.features), { type: "textarea", wide: true })}
    ${field("images", "Фото, каждое с новой строки", arrayToLines(car.images), { type: "textarea", wide: true, rows: 5 })}
    ${field("imagePositions", "Позиции фото, каждая с новой строки", arrayToLines(car.imagePositions), { type: "textarea", wide: true })}
    <div class="field-wide media-row">
      <label><span>Загрузить фото автомобиля</span><input type="file" accept=".jpg,.jpeg,.png,.webp" data-upload-car /></label>
      <button class="button button-outline" type="button" data-upload-car-button>Загрузить</button>
    </div>
    ${car.images?.[0] ? `<img class="preview field-wide" src="${escapeHtml(assetSrc(car.images[0]))}" alt="" />` : ""}
    <div class="field-wide panel-actions">
      <button class="button button-outline" type="button" data-move-car="-1">Выше</button>
      <button class="button button-outline" type="button" data-move-car="1">Ниже</button>
      <button class="button button-danger" type="button" data-delete-car>Удалить автомобиль</button>
    </div>
  `;
}

function readCarForm() {
  const form = $("[data-car-form]");
  const car = selectedCar();
  if (!form || !car) return;
  const data = new FormData(form);
  const nextId = String(data.get("id") || "").trim();
  Object.assign(car, {
    id: nextId || car.id,
    name: String(data.get("name") || "").trim(),
    className: String(data.get("className") || "").trim(),
    classKey: String(data.get("classKey") || "suv"),
    year: data.get("year") ? Number(data.get("year")) : null,
    pricePerDay: data.get("pricePerDay") ? Number(data.get("pricePerDay")) : null,
    priceFrom4Days: data.get("priceFrom4Days") ? Number(data.get("priceFrom4Days")) : null,
    currency: String(data.get("currency") || "$"),
    currencyEn: String(data.get("currency") || "$"),
    priceNote: String(data.get("priceNote") || ""),
    priceNoteEn: String(data.get("priceNoteEn") || ""),
    transmission: String(data.get("transmission") || ""),
    engine: String(data.get("engine") || ""),
    fuel: String(data.get("fuel") || ""),
    fuelKey: String(data.get("fuelKey") || "petrol"),
    seats: data.get("seats") ? Number(data.get("seats")) : null,
    climate: String(data.get("climate") || ""),
    badge: String(data.get("badge") || "blue"),
    isVisible: data.get("isVisible") === "on",
    description: String(data.get("description") || ""),
    features: linesToArray(data.get("features")),
    images: linesToArray(data.get("images")),
    imagePositions: linesToArray(data.get("imagePositions")),
  });
  car.image = car.images[0] || "";
  state.selectedCarId = car.id;
}

function renderSite() {
  const form = $("[data-site-form]");
  if (!form || !state.data) return;
  const site = state.data.site;
  const ru = site.translations?.ru || {};
  const en = site.translations?.en || {};
  form.innerHTML = `
    ${field("heroImage", "Hero изображение", site.heroImage || "", { wide: true })}
    <div class="field-wide media-row">
      <label><span>Загрузить hero изображение</span><input type="file" accept=".jpg,.jpeg,.png,.webp" data-upload-hero /></label>
      <button class="button button-outline" type="button" data-upload-hero-button>Загрузить</button>
    </div>
    ${site.heroImage ? `<img class="preview field-wide" src="${escapeHtml(assetSrc(site.heroImage))}" alt="" />` : ""}
    ${field("ru.home.hero.title", "Hero заголовок RU", ru["home.hero.title"], { wide: true })}
    ${field("en.home.hero.title", "Hero заголовок EN", en["home.hero.title"], { wide: true })}
    ${field("ru.home.hero.text", "Hero подзаголовок RU", ru["home.hero.text"], { type: "textarea", wide: true })}
    ${field("en.home.hero.text", "Hero подзаголовок EN", en["home.hero.text"], { type: "textarea", wide: true })}
    ${field("ru.home.hero.choose", "Кнопка выбрать RU", ru["home.hero.choose"])}
    ${field("en.home.hero.choose", "Кнопка выбрать EN", en["home.hero.choose"])}
    ${field("ru.home.hero.request", "Кнопка заявка RU", ru["home.hero.request"])}
    ${field("en.home.hero.request", "Кнопка заявка EN", en["home.hero.request"])}
    ${field("ru.home.badges.noFees", "Бейдж 1 RU", ru["home.badges.noFees"])}
    ${field("en.home.badges.noFees", "Бейдж 1 EN", en["home.badges.noFees"])}
    ${field("ru.home.badges.delivery", "Бейдж 2 RU", ru["home.badges.delivery"])}
    ${field("en.home.badges.delivery", "Бейдж 2 EN", en["home.badges.delivery"])}
    ${field("ru.home.badges.fast", "Бейдж 3 RU", ru["home.badges.fast"])}
    ${field("en.home.badges.fast", "Бейдж 3 EN", en["home.badges.fast"])}
    ${field("ru.home.fleet.title", "Заголовок автопарка RU", ru["home.fleet.title"])}
    ${field("en.home.fleet.title", "Заголовок автопарка EN", en["home.fleet.title"])}
    ${field("ru.home.destinations.title", "Заголовок направлений RU", ru["home.destinations.title"])}
    ${field("en.home.destinations.title", "Заголовок направлений EN", en["home.destinations.title"])}
    ${field("ru.home.why.title", "Заголовок преимуществ RU", ru["home.why.title"])}
    ${field("en.home.why.title", "Заголовок преимуществ EN", en["home.why.title"])}
    ${field("ru.home.cta.title", "CTA заголовок RU", ru["home.cta.title"])}
    ${field("en.home.cta.title", "CTA заголовок EN", en["home.cta.title"])}
    ${field("ru.home.cta.text", "CTA текст RU", ru["home.cta.text"], { type: "textarea", wide: true })}
    ${field("en.home.cta.text", "CTA текст EN", en["home.cta.text"], { type: "textarea", wide: true })}
  `;
}

function readSiteForm() {
  const form = $("[data-site-form]");
  if (!form) return;
  const data = new FormData(form);
  const site = state.data.site;
  site.heroImage = String(data.get("heroImage") || "");
  site.translations ||= { ru: {}, en: {} };
  for (const [key, value] of data.entries()) {
    if (key.startsWith("ru.")) site.translations.ru[key.slice(3)] = String(value);
    if (key.startsWith("en.")) site.translations.en[key.slice(3)] = String(value);
  }
}

function renderDirections() {
  const root = $("[data-directions-form]");
  if (!root || !state.data) return;
  root.innerHTML = state.data.directions
    .map((item, index) => `
      <article class="resource-card" data-direction-index="${index}">
        <div class="resource-card__head">
          <h3>${escapeHtml(item.title?.ru || "Направление")}</h3>
          <div class="resource-actions">
            <button class="button button-outline" type="button" data-move-direction="-1">Выше</button>
            <button class="button button-outline" type="button" data-move-direction="1">Ниже</button>
            <button class="button button-danger" type="button" data-delete-direction>Удалить</button>
          </div>
        </div>
        <div class="editor-grid">
          ${field("id", "ID", item.id)}
          ${checkbox("isVisible", "Показывать", item.isVisible !== false)}
          ${field("titleRu", "Название RU", item.title?.ru)}
          ${field("titleEn", "Название EN", item.title?.en)}
          ${field("descriptionRu", "Описание RU", item.description?.ru, { type: "textarea", wide: true })}
          ${field("descriptionEn", "Описание EN", item.description?.en, { type: "textarea", wide: true })}
          ${field("image", "Изображение", item.image, { wide: true })}
          <div class="field-wide media-row">
            <label><span>Загрузить изображение направления</span><input type="file" accept=".jpg,.jpeg,.png,.webp" data-upload-direction /></label>
            <button class="button button-outline" type="button" data-upload-direction-button>Загрузить</button>
          </div>
          ${item.image ? `<img class="preview field-wide" src="${escapeHtml(assetSrc(item.image))}" alt="" />` : ""}
        </div>
      </article>
    `)
    .join("");
}

function readDirectionsForm() {
  state.data.directions = $$("[data-direction-index]").map((card) => {
    const data = new FormData();
    $$("input, textarea, select", card).forEach((node) => {
      if (node.type === "checkbox") {
        if (node.checked) data.set(node.name, "on");
      } else if (node.type !== "file") {
        data.set(node.name, node.value);
      }
    });
    return {
      id: String(data.get("id") || uid("direction")),
      title: { ru: String(data.get("titleRu") || ""), en: String(data.get("titleEn") || "") },
      description: { ru: String(data.get("descriptionRu") || ""), en: String(data.get("descriptionEn") || "") },
      image: String(data.get("image") || ""),
      isVisible: data.get("isVisible") === "on",
    };
  });
}

function renderFaq() {
  const root = $("[data-faq-form]");
  if (!root || !state.data) return;
  root.innerHTML = state.data.faq
    .map((item, index) => `
      <article class="resource-card" data-faq-index="${index}">
        <div class="resource-card__head">
          <h3>${escapeHtml(item.question?.ru || "Вопрос")}</h3>
          <div class="resource-actions">
            <button class="button button-outline" type="button" data-move-faq="-1">Выше</button>
            <button class="button button-outline" type="button" data-move-faq="1">Ниже</button>
            <button class="button button-danger" type="button" data-delete-faq>Удалить</button>
          </div>
        </div>
        <div class="editor-grid">
          ${field("id", "ID", item.id)}
          ${checkbox("isVisible", "Показывать", item.isVisible !== false)}
          ${field("questionRu", "Вопрос RU", item.question?.ru, { wide: true })}
          ${field("questionEn", "Вопрос EN", item.question?.en, { wide: true })}
          ${field("answerRu", "Ответ RU", item.answer?.ru, { type: "textarea", wide: true })}
          ${field("answerEn", "Ответ EN", item.answer?.en, { type: "textarea", wide: true })}
        </div>
      </article>
    `)
    .join("");
}

function readFaqForm() {
  state.data.faq = $$("[data-faq-index]").map((card) => {
    const values = {};
    $$("input, textarea", card).forEach((node) => {
      if (node.type === "checkbox") {
        values[node.name] = node.checked;
      } else {
        values[node.name] = node.value;
      }
    });
    return {
      id: values.id || uid("faq"),
      question: { ru: values.questionRu || "", en: values.questionEn || "" },
      answer: { ru: values.answerRu || "", en: values.answerEn || "" },
      isVisible: Boolean(values.isVisible),
    };
  });
}

function renderContacts() {
  const form = $("[data-contacts-form]");
  if (!form || !state.data) return;
  const contacts = state.data.contacts;
  form.innerHTML = `
    ${field("whatsapp", "WhatsApp", contacts.whatsapp)}
    ${field("email", "Email", contacts.email)}
    ${field("addressRu", "Адрес RU", contacts.address?.ru, { wide: true })}
    ${field("addressEn", "Адрес EN", contacts.address?.en, { wide: true })}
    ${field("instagram", "Instagram ссылка", contacts.links?.instagram || contacts.instagram)}
    ${field("telegram", "Telegram ссылка", contacts.links?.telegram)}
    ${field("website", "Сайт", contacts.links?.website)}
    ${field("footerTextRu", "Текст footer RU", contacts.footerText?.ru, { type: "textarea", wide: true })}
    ${field("footerTextEn", "Текст footer EN", contacts.footerText?.en, { type: "textarea", wide: true })}
    ${field("footerCopyRu", "Copyright RU", contacts.footerCopy?.ru, { wide: true })}
    ${field("footerCopyEn", "Copyright EN", contacts.footerCopy?.en, { wide: true })}
  `;
}

function readContactsForm() {
  const form = $("[data-contacts-form]");
  if (!form) return;
  const data = new FormData(form);
  state.data.contacts = {
    whatsapp: String(data.get("whatsapp") || ""),
    email: String(data.get("email") || ""),
    address: { ru: String(data.get("addressRu") || ""), en: String(data.get("addressEn") || "") },
    footerText: { ru: String(data.get("footerTextRu") || ""), en: String(data.get("footerTextEn") || "") },
    footerCopy: { ru: String(data.get("footerCopyRu") || ""), en: String(data.get("footerCopyEn") || "") },
    links: {
      instagram: String(data.get("instagram") || ""),
      telegram: String(data.get("telegram") || ""),
      website: String(data.get("website") || "/"),
    },
  };
}

function readActiveForm(resource) {
  if (resource === "cars") readCarForm();
  if (resource === "site") readSiteForm();
  if (resource === "directions") readDirectionsForm();
  if (resource === "faq") readFaqForm();
  if (resource === "contacts") readContactsForm();
}

async function saveResource(resource) {
  try {
    readActiveForm(resource);
    await request(`/api/admin/${resource}`, {
      method: "PUT",
      body: JSON.stringify(state.data[resource]),
    });
    setStatus("Сохранено");
    renderAll();
  } catch (error) {
    setStatus(error.message, true);
  }
}

async function uploadImage(fileInput, section) {
  const file = fileInput?.files?.[0];
  if (!file) throw new Error("Выберите файл");
  const data = new FormData();
  data.set("section", section);
  data.set("image", file);
  return request("/api/admin/upload", { method: "POST", body: data });
}

function moveItem(array, index, delta) {
  const nextIndex = index + delta;
  if (nextIndex < 0 || nextIndex >= array.length) return;
  [array[index], array[nextIndex]] = [array[nextIndex], array[index]];
}

document.addEventListener("submit", async (event) => {
  if (!event.target.matches("[data-login-form]")) return;
  event.preventDefault();
  const status = $("[data-login-status]");
  const data = Object.fromEntries(new FormData(event.target));
  try {
    await request("/api/admin/login", { method: "POST", body: JSON.stringify(data) });
    await loadData();
    showWorkspace();
  } catch (error) {
    if (status) status.textContent = error.message;
  }
});

document.addEventListener("click", async (event) => {
  const tab = event.target.closest("[data-tab]");
  if (tab) {
    state.activeTab = tab.dataset.tab;
    renderTabs();
    return;
  }

  const save = event.target.closest("[data-save]");
  if (save) {
    await saveResource(save.dataset.save);
    return;
  }

  if (event.target.closest("[data-logout]")) {
    await request("/api/admin/logout", { method: "POST" }).catch(() => null);
    showLogin();
    return;
  }

  const carButton = event.target.closest("[data-select-car]");
  if (carButton) {
    readCarForm();
    state.selectedCarId = carButton.dataset.selectCar;
    renderCars();
    return;
  }

  if (event.target.closest("[data-add-car]")) {
    readCarForm();
    const car = {
      id: uid("car"),
      name: "Новый автомобиль",
      className: "SUV",
      classKey: "suv",
      year: new Date().getFullYear(),
      pricePerDay: null,
      priceFrom4Days: null,
      currency: "$",
      currencyEn: "$",
      priceNote: "",
      priceNoteEn: "",
      transmission: "Автомат",
      engine: "",
      fuel: "Бензин",
      fuelKey: "petrol",
      seats: 5,
      climate: "Климат",
      description: "",
      features: [],
      images: [],
      imagePositions: [],
      badge: "blue",
      isVisible: true,
    };
    state.data.cars.push(car);
    state.selectedCarId = car.id;
    renderCars();
    return;
  }

  if (event.target.closest("[data-delete-car]")) {
    const car = selectedCar();
    if (!car || !confirm(`Удалить ${car.name}?`)) return;
    state.data.cars = state.data.cars.filter((item) => item.id !== car.id);
    state.selectedCarId = state.data.cars[0]?.id || null;
    renderCars();
    return;
  }

  const moveCar = event.target.closest("[data-move-car]");
  if (moveCar) {
    readCarForm();
    const index = state.data.cars.findIndex((car) => car.id === state.selectedCarId);
    moveItem(state.data.cars, index, Number(moveCar.dataset.moveCar));
    renderCars();
    return;
  }

  if (event.target.closest("[data-upload-car-button]")) {
    try {
      const response = await uploadImage($("[data-upload-car]"), "cars");
      const textarea = $('[data-car-form] textarea[name="images"]');
      textarea.value = `${textarea.value.trim()}${textarea.value.trim() ? "\n" : ""}${response.path}`;
      readCarForm();
      renderCars();
      setStatus("Фото загружено");
    } catch (error) {
      setStatus(error.message, true);
    }
    return;
  }

  if (event.target.closest("[data-upload-hero-button]")) {
    try {
      const response = await uploadImage($("[data-upload-hero]"), "hero");
      $('[data-site-form] input[name="heroImage"]').value = response.path;
      readSiteForm();
      renderSite();
      setStatus("Hero изображение загружено");
    } catch (error) {
      setStatus(error.message, true);
    }
    return;
  }

  if (event.target.closest("[data-add-direction]")) {
    readDirectionsForm();
    state.data.directions.push({
      id: uid("direction"),
      title: { ru: "Новое направление", en: "New destination" },
      description: { ru: "", en: "" },
      image: "",
      isVisible: true,
    });
    renderDirections();
    return;
  }

  const directionCard = event.target.closest("[data-direction-index]");
  if (directionCard) {
    const index = Number(directionCard.dataset.directionIndex);
    if (event.target.closest("[data-delete-direction]")) {
      readDirectionsForm();
      state.data.directions.splice(index, 1);
      renderDirections();
      return;
    }
    const move = event.target.closest("[data-move-direction]");
    if (move) {
      readDirectionsForm();
      moveItem(state.data.directions, index, Number(move.dataset.moveDirection));
      renderDirections();
      return;
    }
    if (event.target.closest("[data-upload-direction-button]")) {
      try {
        const response = await uploadImage($("[data-upload-direction]", directionCard), "directions");
        $('input[name="image"]', directionCard).value = response.path;
        readDirectionsForm();
        renderDirections();
        setStatus("Изображение направления загружено");
      } catch (error) {
        setStatus(error.message, true);
      }
      return;
    }
  }

  if (event.target.closest("[data-add-faq]")) {
    readFaqForm();
    state.data.faq.push({
      id: uid("faq"),
      question: { ru: "Новый вопрос", en: "New question" },
      answer: { ru: "", en: "" },
      isVisible: true,
    });
    renderFaq();
    return;
  }

  const faqCard = event.target.closest("[data-faq-index]");
  if (faqCard) {
    const index = Number(faqCard.dataset.faqIndex);
    if (event.target.closest("[data-delete-faq]")) {
      readFaqForm();
      state.data.faq.splice(index, 1);
      renderFaq();
      return;
    }
    const move = event.target.closest("[data-move-faq]");
    if (move) {
      readFaqForm();
      moveItem(state.data.faq, index, Number(move.dataset.moveFaq));
      renderFaq();
    }
  }
});

checkSession().catch((error) => {
  showLogin();
  const status = $("[data-login-status]");
  if (status) status.textContent = error.message;
});
