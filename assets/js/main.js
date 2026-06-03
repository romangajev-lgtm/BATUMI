const body = document.body;
const burger = document.querySelector(".burger");
const menu = document.querySelector("#site-menu");
const bookingForm = document.querySelector(".booking-form");
const cars = window.BATUMI_CARS ?? [];
const publicData = window.BATUMI_PUBLIC ?? {};
const transitionOverlay = document.createElement("div");
transitionOverlay.className = "page-transition";
transitionOverlay.setAttribute("aria-hidden", "true");
document.body.append(transitionOverlay);

function syncHeaderWithScroll() {
  document.querySelector(".site-header")?.classList.toggle("is-scrolled", window.scrollY > 12);
}

syncHeaderWithScroll();
window.addEventListener("scroll", syncHeaderWithScroll, { passive: true });

const badgeClass = {
  gold: "badge-gold",
  dark: "badge-dark",
  blue: "badge-blue",
  neutral: "badge-neutral",
};

const translations = {
  ru: {
    "nav.home": "Главная",
    "nav.catalog": "Каталог",
    "nav.contact": "Связаться",
    "home.hero.title": "Аренда автомобилей в Батуми",
    "home.hero.text": "Комфортные авто для поездок по Грузии - аккуратные модели для города, трассы и горных маршрутов. Прозрачные условия и быстрая подача.",
    "home.hero.choose": "Выбрать авто",
    "home.hero.request": "Оставить заявку",
    "home.badges.noFees": "Без скрытых платежей",
    "home.badges.delivery": "Подача авто",
    "home.badges.support": "Поддержка 24/7",
    "home.badges.fast": "Быстрое бронирование",
    "home.booking.dates": "Даты поездки",
    "home.booking.dateValue": "12 Окт - 15 Окт",
    "home.booking.class": "Класс авто",
    "home.booking.allClasses": "Все классы",
    "home.booking.seats": "Места",
    "home.booking.anySeats": "Любое количество",
    "home.booking.twoSeats": "2 места",
    "home.booking.fiveSeats": "5 мест",
    "home.booking.sevenSeats": "7+ мест",
    "home.booking.search": "Поиск",
    "home.fleet.title": "Наш автопарк",
    "home.fleet.text": "Только проверенные автомобили в идеальном состоянии",
    "home.fleet.all": "Посмотреть все",
    "home.destinations.title": "Направления для поездок",
    "home.destinations.text": "Откройте для себя всю Грузию на комфортном автомобиле - от побережья Батуми до заснеженных вершин Сванетии.",
    "home.why.title": "Почему выбирают нас",
    "home.steps.title": "Как забронировать",
    "home.cta.title": "Нужен автомобиль сегодня?",
    "home.cta.text": "Свяжитесь с нами прямо сейчас, и мы подберем лучший свободный автомобиль за 5 минут. Работаем без выходных.",
    "home.faq.title": "Часто задаваемые вопросы",
    "catalog.title": "Все автомобили",
    "catalog.subtitle": "Выберите автомобиль под ваш маршрут, бюджет и формат поездки по Грузии.",
    "catalog.filters.search": "Поиск по названию авто",
    "catalog.filters.class": "Класс авто",
    "catalog.filters.seats": "Количество мест",
    "catalog.filters.fuel": "Тип топлива",
    "catalog.filters.sort": "Сортировка",
    "catalog.filters.reset": "Сбросить",
    "catalog.found": "Найдено",
    "dest.tbilisi": "Тбилиси",
    "dest.kazbegi": "Казбеги",
    "dest.mestia": "Местия",
    "dest.kutaisi": "Кутаиси",
    "dest.tbilisi.price": "",
    "dest.kazbegi.price": "",
    "dest.mestia.price": "",
    "dest.kutaisi.price": "",
    "benefit.prices.title": "Честные цены",
    "benefit.prices.text": "Никаких скрытых комиссий и неожиданных доплат при возврате.",
    "benefit.cars.title": "Проверенные авто",
    "benefit.cars.text": "Каждый автомобиль проходит регулярный ТО и чистку перед подачей.",
    "benefit.delivery.title": "Быстрая подача",
    "benefit.delivery.text": "Доставим автомобиль в любую точку Батуми или аэропорт за 30 минут.",
    "benefit.driver.title": "Опция водителя",
    "benefit.driver.text": "Возможность аренды авто с профессиональным водителем-гидом.",
    "step.choose.title": "Выберите авто",
    "step.choose.text": "Найдите подходящую модель в каталоге",
    "step.request.title": "Оставьте заявку",
    "step.request.text": "Заполните простую форму на сайте",
    "step.confirm.title": "Подтверждение",
    "step.confirm.text": "Менеджер свяжется для уточнения деталей",
    "step.drive.title": "Поехали",
    "step.drive.text": "Получите ключи и наслаждайтесь поездкой",
    "faq.docs.question": "Какие документы нужны для аренды?",
    "faq.docs.answer": "Для оформления договора необходимы паспорт и водительское удостоверение. Стаж вождения должен быть не менее 2 лет.",
    "faq.city.question": "Есть ли ограничения по городу?",
    "faq.city.answer": "Поездки по Батуми и Грузии доступны без ограничений. Выезд за пределы страны согласовывается отдельно.",
    "faq.deposit.question": "Размер страхового депозита?",
    "faq.deposit.answer": "Депозит зависит от класса автомобиля и фиксируется до бронирования. Мы заранее сообщаем сумму без скрытых условий.",
    "faq.cross.question": "Можно ли выехать в Армению или Турцию?",
    "faq.cross.answer": "Да, для международной поездки подготовим документы и страховку. Маршрут нужно согласовать до выдачи автомобиля.",
    "footer.description": "Simon Car Rental - надежный сервис проката автомобилей в Аджарии. Мы делаем ваши поездки комфортными и безопасными.",
    "footer.contacts": "Контакты",
    "footer.terms": "Условия",
    "footer.privacy": "Instagram",
    "footer.copy": "© 2026 Simon Car Rental. Все права защищены.",
    "car.class.economy": "Эконом",
    "car.class.sedan": "Седан",
    "car.class.suvPlural": "Внедорожники",
  },
  en: {
    "nav.home": "Home",
    "nav.catalog": "Catalog",
    "nav.contact": "Contact Us",
    "home.hero.title": "Car rental in Batumi",
    "home.hero.text": "Comfortable cars for trips across Georgia - tidy models for the city, highways and mountain routes. Transparent terms and fast delivery.",
    "home.hero.choose": "Choose a car",
    "home.hero.request": "Send request",
    "home.badges.noFees": "No hidden fees",
    "home.badges.delivery": "Car delivery",
    "home.badges.support": "24/7 support",
    "home.badges.fast": "Fast booking",
    "home.booking.dates": "Trip dates",
    "home.booking.dateValue": "Oct 12 - Oct 15",
    "home.booking.class": "Car class",
    "home.booking.allClasses": "All classes",
    "home.booking.seats": "Seats",
    "home.booking.anySeats": "Any number",
    "home.booking.twoSeats": "2 seats",
    "home.booking.fiveSeats": "5 seats",
    "home.booking.sevenSeats": "7+ seats",
    "home.booking.search": "Search",
    "home.fleet.title": "Our fleet",
    "home.fleet.text": "Only inspected cars in excellent condition",
    "home.fleet.all": "View all",
    "home.destinations.title": "Trip destinations",
    "home.destinations.text": "Discover Georgia in a comfortable car - from the Batumi coast to the snowy peaks of Svaneti.",
    "home.why.title": "Why choose us",
    "home.steps.title": "How to book",
    "home.cta.title": "Need a car today?",
    "home.cta.text": "Contact us now and we will find the best available car in 5 minutes. We work every day.",
    "home.faq.title": "FAQ",
    "catalog.title": "All cars",
    "catalog.subtitle": "Choose a car for your route, budget and travel format across Georgia.",
    "catalog.filters.search": "Search by car name",
    "catalog.filters.class": "Car class",
    "catalog.filters.seats": "Seats",
    "catalog.filters.fuel": "Fuel type",
    "catalog.filters.sort": "Sorting",
    "catalog.filters.reset": "Reset",
    "catalog.found": "Found",
    "dest.tbilisi": "Tbilisi",
    "dest.kazbegi": "Kazbegi",
    "dest.mestia": "Mestia",
    "dest.kutaisi": "Kutaisi",
    "dest.tbilisi.price": "",
    "dest.kazbegi.price": "",
    "dest.mestia.price": "",
    "dest.kutaisi.price": "",
    "benefit.prices.title": "Fair prices",
    "benefit.prices.text": "No hidden commissions or unexpected charges on return.",
    "benefit.cars.title": "Inspected cars",
    "benefit.cars.text": "Every car receives regular service and cleaning before delivery.",
    "benefit.delivery.title": "Fast delivery",
    "benefit.delivery.text": "We deliver the car anywhere in Batumi or to the airport within 30 minutes.",
    "benefit.driver.title": "Driver option",
    "benefit.driver.text": "Rent a car with a professional driver-guide for your route.",
    "step.choose.title": "Choose a car",
    "step.choose.text": "Find the right model in the catalog",
    "step.request.title": "Send a request",
    "step.request.text": "Fill out a simple form on the website",
    "step.confirm.title": "Confirmation",
    "step.confirm.text": "A manager will contact you to clarify the details",
    "step.drive.title": "Drive",
    "step.drive.text": "Get the keys and enjoy your trip",
    "faq.docs.question": "What documents are required for rental?",
    "faq.docs.answer": "A passport and driver's license are required to sign the agreement. Driving experience must be at least 2 years.",
    "faq.city.question": "Are there city restrictions?",
    "faq.city.answer": "Trips around Batumi and Georgia are available without restrictions. International travel is agreed separately.",
    "faq.deposit.question": "What is the insurance deposit?",
    "faq.deposit.answer": "The deposit depends on the car class and is confirmed before booking. We always state the amount in advance.",
    "faq.cross.question": "Can I drive to Armenia or Turkey?",
    "faq.cross.answer": "Yes, we can prepare documents and insurance for international trips. The route must be agreed before car delivery.",
    "footer.description": "Simon Car Rental - reliable car rental service in Adjara. We make your trips comfortable and safe.",
    "footer.contacts": "Contacts",
    "footer.terms": "Terms",
    "footer.privacy": "Instagram",
    "footer.copy": "© 2026 Simon Car Rental. All rights reserved.",
    "car.class.economy": "Economy",
    "car.class.sedan": "Sedan",
    "car.class.suvPlural": "SUVs",
  },
};

const carLabels = {
  ru: {
    classes: { economy: "Эконом", sedan: "Седан", "4x4": "4x4", suv: "SUV", convertible: "Кабриолет" },
    fuel: { petrol: "Бензин", diesel: "Дизель", hybrid: "Гибрид", electric: "Электро" },
    transmission: { "Автомат": "Автомат" },
    climate: "Климат",
    seats: (count) => `${count} мест`,
    year: (year) => `${year} год`,
    perDay: "/сутки",
    priceOnRequest: "по запросу",
    book: "Забронировать",
    emptyTitle: "Автомобили не найдены",
    emptyText: "Измените параметры фильтра или сбросьте поиск.",
  },
  en: {
    classes: { economy: "Economy", sedan: "Sedan", "4x4": "4x4", suv: "SUV", convertible: "Convertible" },
    fuel: { petrol: "Petrol", diesel: "Diesel", hybrid: "Hybrid", electric: "Electric" },
    transmission: { "Автомат": "Automatic" },
    climate: "A/C",
    seats: (count) => `${count} seats`,
    year: (year) => `${year}`,
    perDay: "/day",
    priceOnRequest: "on request",
    book: "Book now",
    emptyTitle: "No cars found",
    emptyText: "Change the filters or reset your search.",
  },
};

if (publicData.site?.translations) {
  Object.entries(publicData.site.translations).forEach(([lang, dictionary]) => {
    translations[lang] = { ...(translations[lang] || {}), ...dictionary };
  });
}

let currentLanguage = localStorage.getItem("batumi-lang") || "ru";

function t(key) {
  return translations[currentLanguage]?.[key] ?? translations.ru[key] ?? key;
}

function applyLanguage(lang) {
  currentLanguage = translations[lang] ? lang : "ru";
  const dictionary = translations[currentLanguage];
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (dictionary[key]) node.textContent = dictionary[key];
  });
  document.querySelectorAll("[data-i18n-value]").forEach((node) => {
    const key = node.dataset.i18nValue;
    if (dictionary[key]) node.value = dictionary[key];
  });
  document.querySelectorAll(".language-current").forEach((node) => {
    node.textContent = currentLanguage.toUpperCase();
  });
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.lang === currentLanguage);
  });
  translateFooterFallbacks();
  translateCatalogSelects();
  renderDynamicContent();
  localStorage.setItem("batumi-lang", currentLanguage);
}

function translateFooterFallbacks() {
  const footer = document.querySelector(".footer");
  if (!footer) return;
  const brandText = footer.querySelector(".footer-brand p");
  if (brandText) brandText.textContent = t("footer.description");
  const contactsTitle = footer.querySelector(".footer-contacts h3");
  if (contactsTitle) contactsTitle.textContent = t("footer.contacts");
}

function localized(value) {
  if (!value || typeof value !== "object") return value || "";
  return value[currentLanguage] ?? value.ru ?? value.en ?? "";
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getPageRelativePath(path) {
  if (!path) return "";
  if (/^(https?:|data:|blob:|mailto:|tel:)/.test(path)) return path;
  const clean = path.replace(/^\//, "");
  const prefix = window.location.pathname.includes("/catalog") ? "../" : "";
  return `${prefix}${clean}`;
}

function renderHeroData() {
  const heroImage = publicData.site?.heroImage;
  const image = document.querySelector(".hero-media img");
  if (image && heroImage) image.src = getPageRelativePath(heroImage);
}

function renderDirectionsData() {
  const directions = Array.isArray(publicData.directions) ? publicData.directions : null;
  const grid = document.querySelector(".destination-grid");
  if (!grid || !directions) return;
  grid.innerHTML = directions
    .map((direction) => `
      <article class="destination-card">
        <img src="${escapeHtml(getPageRelativePath(direction.image))}" width="900" height="1200" loading="lazy" decoding="async" alt="${escapeHtml(localized(direction.title))}" />
        <div>
          <h3>${escapeHtml(localized(direction.title))}</h3>
          <p>${escapeHtml(localized(direction.description))}</p>
        </div>
      </article>
    `)
    .join("");
}

function renderFaqData() {
  const faq = Array.isArray(publicData.faq) ? publicData.faq : null;
  const list = document.querySelector(".faq-list");
  if (!list || !faq) return;
  list.innerHTML = faq
    .map((item, index) => `
      <article class="faq-item ${index === 0 ? "is-open" : ""}">
        <button class="faq-question" type="button" aria-expanded="${index === 0 ? "true" : "false"}">
          <span>${escapeHtml(localized(item.question))}</span>
          <span class="material-symbols-outlined">expand_more</span>
        </button>
        <div class="faq-answer">
          <div class="faq-answer-inner">
            <p>${escapeHtml(localized(item.answer))}</p>
          </div>
        </div>
      </article>
    `)
    .join("");
  setupFaqToggles(list);
}

function contactHref(kind, value) {
  if (!value) return "";
  if (kind === "email") return `mailto:${value}?subject=Rental%20request`;
  if (kind === "whatsapp") return `https://wa.me/${String(value).replace(/[^\d]/g, "")}`;
  if (kind === "instagram") return value;
  return value;
}

function renderContactsData() {
  const contacts = publicData.contacts;
  if (!contacts) return;
  const footerBrand = document.querySelector(".footer-brand p");
  if (footerBrand) footerBrand.textContent = localized(contacts.footerText);
  const footerCopy = document.querySelector("[data-i18n='footer.copy']");
  if (footerCopy) footerCopy.textContent = localized(contacts.footerCopy);

  document.querySelectorAll(".footer-contacts p").forEach((node) => {
    const icon = node.querySelector(".material-symbols-outlined")?.textContent.trim();
    if (icon === "phone") node.lastChild.textContent = contacts.whatsapp || "";
    if (icon === "mail") node.lastChild.textContent = contacts.email || "";
    if (icon === "photo_camera") {
      const instagramHref = contactHref("instagram", contacts.links?.instagram || contacts.instagram);
      const link = node.querySelector("a");
      if (link && instagramHref) {
        link.href = instagramHref;
        link.textContent = "Instagram";
      } else if (node.lastChild) {
        node.lastChild.textContent = instagramHref ? "Instagram" : "";
      }
    }
    if (icon === "location_on") node.lastChild.textContent = localized(contacts.address);
  });

  document.querySelectorAll('a[href^="https://wa.me/"]').forEach((link) => {
    const href = contactHref("whatsapp", contacts.whatsapp);
    if (href) link.href = href;
  });
  document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
    const href = contactHref("email", contacts.email);
    if (href) link.href = href;
  });
  document.querySelectorAll('a[href*="instagram.com"]').forEach((link) => {
    const href = contactHref("instagram", contacts.links?.instagram || contacts.instagram);
    if (href) link.href = href;
  });
}

function renderDynamicContent() {
  renderHeroData();
  renderDirectionsData();
  renderFaqData();
  renderContactsData();
}

function setOptions(selector, labels) {
  const select = document.querySelector(selector);
  if (!select) return;
  [...select.options].forEach((option, index) => {
    if (labels[index]) option.textContent = labels[index];
  });
}

function translateCatalogSelects() {
  if (currentLanguage === "en") {
    setOptions('select[name="class"]', ["All", "SUV", "Convertible"]);
    setOptions('select[name="sort"]', ["Default", "Lowest price", "Highest price"]);
    document.querySelector('input[name="query"]')?.setAttribute("placeholder", "For example, Mustang");
  } else {
    setOptions('select[name="class"]', ["Все", "SUV", "Кабриолет"]);
    setOptions('select[name="sort"]', ["По умолчанию", "Сначала дешевле", "Сначала дороже"]);
    document.querySelector('input[name="query"]')?.setAttribute("placeholder", "Например, Mustang");
  }
  refreshCustomSelects();
}

function enhanceSelect(select) {
  if (select.dataset.enhanced === "true") return;
  select.dataset.enhanced = "true";
  select.classList.add("native-select");
  select.parentElement?.classList.add("control--custom-select");

  const custom = document.createElement("div");
  custom.className = "custom-select";
  custom.innerHTML = `
    <button class="custom-select__button" type="button" aria-haspopup="listbox" aria-expanded="false">
      <span></span>
      <span class="material-symbols-outlined" aria-hidden="true">expand_more</span>
    </button>
    <div class="custom-select__list" role="listbox"></div>
  `;
  select.insertAdjacentElement("afterend", custom);

  const button = custom.querySelector(".custom-select__button");
  const list = custom.querySelector(".custom-select__list");

  button.addEventListener("click", () => {
    const isOpen = custom.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(isOpen));
    document.querySelectorAll(".custom-select.is-open").forEach((node) => {
      if (node !== custom) {
        node.classList.remove("is-open");
        node.querySelector(".custom-select__button")?.setAttribute("aria-expanded", "false");
      }
    });
  });

  list.addEventListener("click", (event) => {
    const option = event.target.closest("[data-value]");
    if (!option) return;
    select.value = option.dataset.value;
    select.dispatchEvent(new Event("change", { bubbles: true }));
    custom.classList.remove("is-open");
    button.setAttribute("aria-expanded", "false");
    refreshCustomSelect(select);
  });
}

function refreshCustomSelect(select) {
  const custom = select.nextElementSibling;
  if (!custom?.classList.contains("custom-select")) return;
  const label = custom.querySelector(".custom-select__button span:first-child");
  const list = custom.querySelector(".custom-select__list");
  const selected = select.selectedOptions[0];
  label.textContent = selected?.textContent || "";
  list.innerHTML = [...select.options]
    .map((option) => `
      <button class="custom-select__option${option.selected ? " is-active" : ""}" type="button" role="option" data-value="${option.value}" aria-selected="${option.selected}">
        ${option.textContent}
      </button>
    `)
    .join("");
}

function refreshCustomSelects() {
  document.querySelectorAll(".catalog-filters select").forEach((select) => {
    enhanceSelect(select);
    refreshCustomSelect(select);
  });
}

document.addEventListener("click", (event) => {
  if (event.target.closest(".custom-select")) return;
  document.querySelectorAll(".custom-select.is-open").forEach((node) => {
    node.classList.remove("is-open");
    node.querySelector(".custom-select__button")?.setAttribute("aria-expanded", "false");
  });
});

function getAssetImageSrc(image) {
  if (/^(https?:|data:|blob:)/.test(image)) return image;
  const clean = image.replace(/^\//, "");
  const imageBase = window.location.pathname.includes("/catalog")
    ? "../"
    : "";
  if (clean.startsWith("uploads/") || clean.startsWith("assets/images/")) return `${imageBase}${clean}`;
  const fileName = clean.replace(/^assets\/images\//, "");
  const legacyImageBase = window.location.pathname.includes("/catalog")
    ? "../assets/images/"
    : "assets/images/";
  return `${legacyImageBase}${fileName}`;
}

function getCarImageSrc(car, index = 0) {
  const images = Array.isArray(car.images) && car.images.length > 0 ? car.images : [car.image];
  return getAssetImageSrc(images[index] ?? images[0]);
}

function toAbsoluteUrl(src) {
  if (!src) return "";
  if (/^(https?:|data:|blob:)/.test(src)) return src;
  return new URL(src, window.location.href).href;
}

function getCarImagePosition(car, index = 0) {
  return Array.isArray(car.imagePositions) ? car.imagePositions[index] ?? car.imagePositions[0] ?? "center" : "center";
}

function getCarImageBg(car, index = 0) {
  return `url("${toAbsoluteUrl(getCarImageSrc(car, index))}")`;
}

function formatCarPrice(car) {
  const labels = carLabels[currentLanguage] ?? carLabels.ru;
  if (!hasCarPrice(car)) return labels.priceOnRequest;
  const currency = currentLanguage === "en" ? car.currencyEn ?? car.currency : car.currency;
  return currency === "$" ? `$${car.price}` : `${car.price} ${currency}`;
}

function hasCarPrice(car) {
  return car.price !== null && car.price !== undefined && car.price !== "" && Number.isFinite(Number(car.price));
}

function compareCarPrice(a, b, direction = "asc") {
  const aHasPrice = hasCarPrice(a);
  const bHasPrice = hasCarPrice(b);
  if (aHasPrice !== bHasPrice) return aHasPrice ? -1 : 1;
  if (!aHasPrice && !bHasPrice) return 0;
  return direction === "asc" ? a.price - b.price : b.price - a.price;
}

function createCarCard(car) {
  const labels = carLabels[currentLanguage] ?? carLabels.ru;
  const className = labels.classes[car.classKey] ?? car.className;
  const fuel = labels.fuel[car.fuelKey] ?? car.fuel;
  const transmission = labels.transmission[car.transmission] ?? car.transmission;
  const climate = currentLanguage === "en" ? labels.climate : car.climate;
  const priceNote = currentLanguage === "en" ? car.priceNoteEn : car.priceNote;
  const images = Array.isArray(car.images) && car.images.length > 0 ? car.images : [car.image];
  const hasGallery = images.length > 1;
  const safeName = escapeHtml(car.name);
  const article = document.createElement("article");
  article.className = "car-card";
  article.dataset.carId = car.id;
  article.dataset.imageIndex = "0";
  article.innerHTML = `
    <div class="car-image" data-gallery-size="${images.length}" style='--car-image-bg: ${getCarImageBg(car, 0)};'>
      <img src="${escapeHtml(getCarImageSrc(car))}" alt="${safeName}" loading="lazy" decoding="async" data-car-photo style="object-position: ${escapeHtml(getCarImagePosition(car, 0))};" />
      <span class="badge ${badgeClass[car.badge] ?? "badge-dark"}">${escapeHtml(className)}</span>
      ${hasGallery ? `
        <button class="car-gallery-button car-gallery-button--prev" type="button" data-gallery-direction="-1" aria-label="Предыдущее фото">
          <span class="material-symbols-outlined" aria-hidden="true">chevron_left</span>
        </button>
        <button class="car-gallery-button car-gallery-button--next" type="button" data-gallery-direction="1" aria-label="Следующее фото">
          <span class="material-symbols-outlined" aria-hidden="true">chevron_right</span>
        </button>
        <div class="car-gallery-dots" aria-hidden="true">
          ${images.map((_, index) => `<span class="${index === 0 ? "is-active" : ""}"></span>`).join("")}
        </div>
      ` : ""}
    </div>
    <div class="car-body">
      <div class="car-title-row">
        <h3>${safeName}</h3>
        <p class="price">
          <strong>${escapeHtml(formatCarPrice(car))}</strong>
          ${hasCarPrice(car) ? `<span>${labels.perDay}</span>` : ""}
        </p>
      </div>
      ${priceNote ? `<p class="price-note">${escapeHtml(priceNote)}</p>` : ""}
      <ul class="specs">
        ${car.year ? `<li><span class="material-symbols-outlined">calendar_month</span>${escapeHtml(labels.year(car.year))}</li>` : ""}
        ${car.engine ? `<li><span class="material-symbols-outlined">speed</span>${escapeHtml(car.engine)}</li>` : ""}
        <li><span class="material-symbols-outlined">settings</span>${escapeHtml(transmission)}</li>
        <li><span class="material-symbols-outlined">local_gas_station</span>${escapeHtml(fuel)}</li>
        <li><span class="material-symbols-outlined">groups</span>${escapeHtml(labels.seats(car.seats))}</li>
        <li><span class="material-symbols-outlined">ac_unit</span>${escapeHtml(climate)}</li>
      </ul>
      <button class="button button-ghost js-book-car" type="button" data-car-id="${escapeHtml(car.id)}">${labels.book}</button>
    </div>
  `;
  return article;
}

function renderCars(container, list) {
  container.innerHTML = "";
  if (list.length === 0) {
    const labels = carLabels[currentLanguage] ?? carLabels.ru;
    container.innerHTML = `
      <div class="empty-state">
        <h3>${labels.emptyTitle}</h3>
        <p>${labels.emptyText}</p>
      </div>
    `;
    return;
  }
  list.forEach((car) => container.append(createCarCard(car)));
}

function renderFeaturedCars() {
  document.querySelectorAll("[data-cars]").forEach((container) => {
    const limit = Number(container.dataset.limit || cars.length);
    renderCars(container, cars.slice(0, limit));
  });
}

function switchCarPhoto(card, direction) {
  const car = cars.find((item) => item.id === card.dataset.carId);
  if (!car) return;
  const images = Array.isArray(car.images) && car.images.length > 0 ? car.images : [car.image];
  if (images.length < 2) return;

  const image = card.querySelector("[data-car-photo]");
  if (!image) return;

  const currentIndex = Number(card.dataset.imageIndex || 0);
  const nextIndex = (currentIndex + direction + images.length) % images.length;
  card.dataset.imageIndex = String(nextIndex);
  image.classList.add("is-switching");
  window.setTimeout(() => {
    const nextSrc = getCarImageSrc(car, nextIndex);
    image.src = nextSrc;
    image.style.objectPosition = getCarImagePosition(car, nextIndex);
    image.closest(".car-image")?.style.setProperty("--car-image-bg", `url("${toAbsoluteUrl(nextSrc)}")`);
    image.classList.remove("is-switching");
  }, 120);

  card.querySelectorAll(".car-gallery-dots span").forEach((dot, index) => {
    dot.classList.toggle("is-active", index === nextIndex);
  });
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-gallery-direction]");
  if (!button) return;
  event.preventDefault();
  event.stopPropagation();
  const card = button.closest(".car-card");
  if (!card) return;
  switchCarPhoto(card, Number(button.dataset.galleryDirection));
});

burger?.addEventListener("click", () => {
  const isOpen = body.classList.toggle("menu-open");
  burger.setAttribute("aria-expanded", String(isOpen));
});

menu?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    body.classList.remove("menu-open");
    burger?.setAttribute("aria-expanded", "false");
  }
});

document.querySelectorAll(".language-toggle").forEach((toggle) => {
  toggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const switcher = toggle.closest(".language-switcher");
    const isOpen = switcher?.classList.toggle("is-open") ?? false;
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
});

document.querySelectorAll("[data-lang]").forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.lang);
    renderFeaturedCars();
    renderCatalog();
    button.closest(".language-switcher")?.classList.remove("is-open");
    button.closest(".language-switcher")?.querySelector(".language-toggle")?.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("click", () => {
  document.querySelectorAll(".language-switcher.is-open").forEach((switcher) => {
    switcher.classList.remove("is-open");
    switcher.querySelector(".language-toggle")?.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll('a[href="catalog/index.html"], a[href="../index.html"], a[href="index.html"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#")) return;
    event.preventDefault();
    transitionOverlay.classList.add("is-active");
    window.setTimeout(() => {
      window.location.href = href;
    }, 360);
  });
});

function setupFaqToggles(scope = document) {
  scope.querySelectorAll(".faq-question").forEach((button) => {
    if (button.dataset.faqReady === "true") return;
    button.dataset.faqReady = "true";
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      const isOpen = item?.classList.toggle("is-open") ?? false;
      button.setAttribute("aria-expanded", String(isOpen));
    });
  });
}

setupFaqToggles();

document.querySelectorAll(".faq-question").forEach((button) => {
  if (button.dataset.faqReady === "true") return;
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const isOpen = item?.classList.toggle("is-open") ?? false;
    button.setAttribute("aria-expanded", String(isOpen));
  });
});

bookingForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#catalog")?.scrollIntoView({ behavior: "smooth" });
});

function padDatePart(value) {
  return String(value).padStart(2, "0");
}

function formatDisplayDate(date) {
  return `${padDatePart(date.getDate())}.${padDatePart(date.getMonth() + 1)}.${date.getFullYear()}`;
}

function formatIsoDate(date) {
  return `${date.getFullYear()}-${padDatePart(date.getMonth() + 1)}-${padDatePart(date.getDate())}`;
}

function parseDisplayDate(value) {
  const match = String(value || "").match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
  if (!match) return null;
  const date = new Date(Number(match[3]), Number(match[2]) - 1, Number(match[1]));
  return Number.isNaN(date.getTime()) ? null : date;
}

function closeDatePickers(except) {
  document.querySelectorAll(".date-popover.is-open").forEach((popover) => {
    if (popover !== except) popover.classList.remove("is-open");
  });
}

function renderDatePicker(input, viewDate = parseDisplayDate(input.value) || new Date()) {
  const field = input.closest(".field");
  if (!field) return;

  let popover = field.querySelector(".date-popover");
  if (!popover) {
    popover = document.createElement("div");
    popover.className = "date-popover";
    field.append(popover);
  }

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  input.dataset.viewYear = String(year);
  input.dataset.viewMonth = String(month);

  const monthNames = currentLanguage === "en"
    ? ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
    : ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"];
  const weekDays = currentLanguage === "en"
    ? ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"]
    : ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

  const firstDay = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const selectedIso = input.dataset.iso || "";
  const todayIso = formatIsoDate(new Date());
  const cells = [];

  for (let i = 0; i < firstDay; i += 1) cells.push('<span class="date-popover__empty"></span>');
  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(year, month, day);
    const iso = formatIsoDate(date);
    cells.push(`
      <button class="date-popover__day${iso === selectedIso ? " is-selected" : ""}${iso === todayIso ? " is-today" : ""}" type="button" data-date-value="${iso}">
        ${day}
      </button>
    `);
  }

  popover.innerHTML = `
    <div class="date-popover__header">
      <button type="button" data-date-nav="-1" aria-label="${currentLanguage === "en" ? "Previous month" : "Предыдущий месяц"}">
        <span class="material-symbols-outlined" aria-hidden="true">chevron_left</span>
      </button>
      <strong>${monthNames[month]} ${year}</strong>
      <button type="button" data-date-nav="1" aria-label="${currentLanguage === "en" ? "Next month" : "Следующий месяц"}">
        <span class="material-symbols-outlined" aria-hidden="true">chevron_right</span>
      </button>
    </div>
    <div class="date-popover__weekdays">${weekDays.map((day) => `<span>${day}</span>`).join("")}</div>
    <div class="date-popover__grid">${cells.join("")}</div>
  `;

  popover.querySelectorAll("[data-date-nav]").forEach((button) => {
    button.addEventListener("click", () => {
      renderDatePicker(input, new Date(year, month + Number(button.dataset.dateNav), 1));
      field.querySelector(".date-popover")?.classList.add("is-open");
    });
  });

  popover.querySelectorAll("[data-date-value]").forEach((button) => {
    button.addEventListener("click", () => {
      const [selectedYear, selectedMonth, selectedDay] = button.dataset.dateValue.split("-").map(Number);
      const selectedDate = new Date(selectedYear, selectedMonth - 1, selectedDay);
      input.value = formatDisplayDate(selectedDate);
      input.dataset.iso = button.dataset.dateValue;
      input.dispatchEvent(new Event("change", { bubbles: true }));
      closeDatePickers();
    });
  });
}

function setupDatePickers(scope = document) {
  scope.querySelectorAll("[data-date-input]").forEach((input) => {
    renderDatePicker(input);
    input.addEventListener("click", (event) => {
      event.stopPropagation();
      const popover = input.closest(".field")?.querySelector(".date-popover");
      renderDatePicker(input, new Date(Number(input.dataset.viewYear), Number(input.dataset.viewMonth), 1));
      closeDatePickers(popover);
      popover?.classList.toggle("is-open");
    });
    input.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeDatePickers();
    });
  });
}

document.addEventListener("click", (event) => {
  if (event.target.closest?.(".date-popover, [data-date-input]")) return;
  closeDatePickers();
});

async function sendBookingRequest(payload) {
  const response = await fetch("/api/send-telegram", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const result = await response.json().catch(() => ({}));

  if (!response.ok || result.ok === false) {
    throw new Error(result.error || `HTTP ${response.status}`);
  }

  return result;
}

function ensureBookingModal() {
  let modal = document.querySelector(".booking-modal");
  if (modal) return modal;

  modal = document.createElement("div");
  modal.className = "booking-modal";
  modal.setAttribute("aria-hidden", "true");
  modal.innerHTML = `
    <div class="booking-modal__backdrop" data-close-modal></div>
    <section class="booking-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="booking-modal-title">
      <button class="booking-modal__close" type="button" aria-label="Close form" data-close-modal>
        <span class="material-symbols-outlined">close</span>
      </button>
      <p class="eyebrow">${currentLanguage === "en" ? "Rental request" : "Заявка на аренду"}</p>
      <h2 id="booking-modal-title">${currentLanguage === "en" ? "Send a request" : "Оставить заявку"}</h2>
      <p class="selected-car">${currentLanguage === "en" ? "Selected car" : "Выбранный автомобиль"}: <strong data-selected-car>Автомобиль</strong></p>
      <form class="modal-form">
        <input type="hidden" name="car" />
        <label class="field">
          <span>${currentLanguage === "en" ? "Name" : "Имя"}</span>
          <span class="control"><input type="text" name="name" required autocomplete="name" placeholder="${currentLanguage === "en" ? "Your name" : "Ваше имя"}" /></span>
        </label>
        <label class="field">
          <span>${currentLanguage === "en" ? "Phone" : "Телефон"}</span>
          <span class="control"><input type="tel" name="phone" required autocomplete="tel" inputmode="tel" placeholder="+995" /></span>
        </label>
        <label class="field">
          <span>Instagram / WhatsApp</span>
          <span class="control"><input type="text" name="messenger" placeholder="@username ${currentLanguage === "en" ? "or phone" : "или номер"}" /></span>
        </label>
        <div class="modal-form__dates">
          <label class="field">
            <span>${currentLanguage === "en" ? "Start date" : "Дата начала аренды"}</span>
            <span class="control date-control">
              <input type="text" name="startDate" readonly autocomplete="off" data-date-input placeholder="${currentLanguage === "en" ? "dd.mm.yyyy" : "дд.мм.гггг"}" />
              <span class="material-symbols-outlined date-control__icon" aria-hidden="true">calendar_month</span>
            </span>
          </label>
          <label class="field">
            <span>${currentLanguage === "en" ? "Return date" : "Дата возврата"}</span>
            <span class="control date-control">
              <input type="text" name="endDate" readonly autocomplete="off" data-date-input placeholder="${currentLanguage === "en" ? "dd.mm.yyyy" : "дд.мм.гггг"}" />
              <span class="material-symbols-outlined date-control__icon" aria-hidden="true">calendar_month</span>
            </span>
          </label>
        </div>
        <label class="field">
          <span>${currentLanguage === "en" ? "Comment" : "Комментарий"}</span>
          <textarea name="comment" rows="4" placeholder="${currentLanguage === "en" ? "Route, delivery time or extra requests" : "Маршрут, время подачи или дополнительные пожелания"}"></textarea>
        </label>
        <button class="button button-primary" type="submit">${currentLanguage === "en" ? "Send request" : "Отправить заявку"}</button>
        <p class="form-success" role="status"></p>
      </form>
    </section>
  `;
  document.body.append(modal);
  setupDatePickers(modal);

  modal.querySelectorAll("[data-close-modal]").forEach((control) => {
    control.addEventListener("click", closeBookingModal);
  });

  modal.querySelector(".modal-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const success = modal.querySelector(".form-success");
    const submitButton = form.querySelector('button[type="submit"]');
    const originalButtonText = submitButton?.textContent || "";
    const formData = new FormData(form);
    const selectedCar = String(formData.get("car") || "");
    const payload = Object.fromEntries(formData.entries());
    payload.page = window.location.href;

    if (success) {
      success.classList.remove("is-error");
      success.textContent = currentLanguage === "en" ? "Sending..." : "Отправляем...";
    }
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = currentLanguage === "en" ? "Sending..." : "Отправляем...";
    }

    try {
      await sendBookingRequest(payload);

      form.reset();
      const carInput = form.querySelector('input[name="car"]');
      if (carInput) carInput.value = selectedCar;
      if (success) {
        success.classList.remove("is-error");
        success.textContent = currentLanguage === "en"
          ? "Request sent. We will contact you shortly."
          : "Заявка отправлена. Мы свяжемся с вами в ближайшее время.";
      }
    } catch (error) {
      console.error("Booking request failed:", error);
      if (success) {
        success.classList.add("is-error");
        const reason = error instanceof Error && error.message ? ` ${error.message}` : "";
        success.textContent = currentLanguage === "en"
          ? `Could not send the request.${reason}`
          : `Не удалось отправить заявку.${reason}`;
      }
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
      }
    }
  });

  return modal;
}

function openBookingModal(carId) {
  document.querySelector(".booking-modal")?.remove();
  const car = cars.find((item) => item.id === carId);
  const modal = ensureBookingModal();
  const selectedCar = modal.querySelector("[data-selected-car]");
  const carInput = modal.querySelector('input[name="car"]');
  const success = modal.querySelector(".form-success");

  if (selectedCar) selectedCar.textContent = car?.name ?? "Автомобиль";
  if (carInput) carInput.value = car ? `${car.name} (${car.id})` : "";
  if (success) success.textContent = "";

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  body.classList.add("modal-open");
  modal.querySelector('input[name="name"]')?.focus();
}

function closeBookingModal() {
  const modal = document.querySelector(".booking-modal");
  modal?.classList.remove("is-open");
  modal?.setAttribute("aria-hidden", "true");
  body.classList.remove("modal-open");
}

document.addEventListener("click", (event) => {
  const button = event.target.closest?.(".js-book-car");
  if (!button) return;
  openBookingModal(button.dataset.carId);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeBookingModal();
});

const catalogGrid = document.querySelector("[data-catalog-grid]");
const catalogFilters = document.querySelector("[data-catalog-filters]");
const catalogCount = document.querySelector("[data-catalog-count]");

function getFilteredCars() {
  if (!catalogFilters) return cars;
  const data = new FormData(catalogFilters);
  const query = String(data.get("query") || "").trim().toLowerCase();
  const classKey = String(data.get("class") || "all");
  const sort = String(data.get("sort") || "default");

  const filtered = cars.filter((car) => {
    const matchesQuery = car.name.toLowerCase().includes(query);
    const matchesClass = classKey === "all" || car.classKey === classKey;
    return matchesQuery && matchesClass;
  });

  if (sort === "price-asc") filtered.sort((a, b) => compareCarPrice(a, b, "asc"));
  if (sort === "price-desc") filtered.sort((a, b) => compareCarPrice(a, b, "desc"));
  return filtered;
}

function renderCatalog() {
  if (!catalogGrid) return;
  const filtered = getFilteredCars();
  renderCars(catalogGrid, filtered);
  if (catalogCount) {
    catalogCount.textContent = `${filtered.length} ${currentLanguage === "en" ? "of" : "из"} ${cars.length}`;
  }
}

catalogFilters?.addEventListener("input", renderCatalog);
catalogFilters?.addEventListener("change", renderCatalog);
catalogFilters?.addEventListener("reset", () => {
  window.setTimeout(() => {
    translateCatalogSelects();
    renderCatalog();
  }, 0);
});

applyLanguage(currentLanguage);
renderFeaturedCars();
renderCatalog();
