const crypto = require("crypto");
const fs = require("fs");
const https = require("https");
const path = require("path");

require("dotenv").config();

const express = require("express");
const multer = require("multer");
const session = require("express-session");

const app = express();
const rootDir = __dirname;
const dataDir = path.join(rootDir, "data");
const backupDir = path.join(rootDir, "backups");
const publicDir = path.join(rootDir, "public");
const uploadRoot = path.join(publicDir, "uploads");
const adminDir = path.join(rootDir, "admin");
const assetDir = path.join(rootDir, "assets");
const txtDir = path.join(rootDir, "TXT");

const port = Number(process.env.PORT || 3000);
const adminLogin = process.env.ADMIN_LOGIN || "admin";
const adminPassword = process.env.ADMIN_PASSWORD || "change_me";
const sessionSecret = process.env.SESSION_SECRET || crypto.randomBytes(32).toString("hex");

const dataFiles = {
  cars: "cars.json",
  site: "site.json",
  faq: "faq.json",
  directions: "directions.json",
  contacts: "contacts.json",
};

const uploadSections = new Set(["cars", "directions", "hero", "general"]);
const allowedExtensions = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const allowedMimeTypes = new Set(["image/jpeg", "image/png", "image/webp"]);

for (const dir of [
  dataDir,
  backupDir,
  uploadRoot,
  path.join(uploadRoot, "cars"),
  path.join(uploadRoot, "directions"),
  path.join(uploadRoot, "hero"),
]) {
  fs.mkdirSync(dir, { recursive: true });
}

app.disable("x-powered-by");
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(
  session({
    name: "batumi_admin",
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      maxAge: 1000 * 60 * 60 * 12,
    },
  }),
);

function dataPath(key) {
  if (!dataFiles[key]) throw new Error(`Unknown data file: ${key}`);
  return path.join(dataDir, dataFiles[key]);
}

function readJson(key) {
  const filePath = dataPath(key);
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function timestamp() {
  const now = new Date();
  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
    String(now.getHours()).padStart(2, "0"),
    String(now.getMinutes()).padStart(2, "0"),
    String(now.getSeconds()).padStart(2, "0"),
  ].join("-");
}

function backupJson(key) {
  const filePath = dataPath(key);
  if (!fs.existsSync(filePath)) return;
  const baseName = path.basename(dataFiles[key], ".json");
  fs.copyFileSync(filePath, path.join(backupDir, `${baseName}-${timestamp()}.json`));
}

function writeJson(key, value) {
  backupJson(key);
  fs.writeFileSync(dataPath(key), `${JSON.stringify(value, null, 2)}\n`, "utf8");
}

function textField(value, maxLength = 1000) {
  return String(value || "").trim().slice(0, maxLength);
}

function telegramRequest(token, payload) {
  const body = JSON.stringify(payload);

  return new Promise((resolve, reject) => {
    const request = https.request(
      {
        hostname: "api.telegram.org",
        path: `/bot${token}/sendMessage`,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(body),
        },
        timeout: 10000,
      },
      (response) => {
        let data = "";
        response.setEncoding("utf8");
        response.on("data", (chunk) => {
          data += chunk;
        });
        response.on("end", () => {
          let parsed = {};
          try {
            parsed = data ? JSON.parse(data) : {};
          } catch {
            parsed = {};
          }

          if (response.statusCode >= 200 && response.statusCode < 300 && parsed.ok !== false) {
            resolve(parsed);
            return;
          }

          reject(new Error(parsed.description || `Telegram API responded with ${response.statusCode}`));
        });
      },
    );

    request.on("timeout", () => {
      request.destroy(new Error("Telegram request timed out"));
    });
    request.on("error", reject);
    request.write(body);
    request.end();
  });
}

function requireAdmin(req, res, next) {
  if (req.session?.isAdmin) {
    next();
    return;
  }
  res.status(401).json({ error: "Unauthorized" });
}

function safeCompare(a, b) {
  const left = Buffer.from(String(a));
  const right = Buffer.from(String(b));
  return left.length === right.length && crypto.timingSafeEqual(left, right);
}

function asPublicCar(car) {
  return {
    ...car,
    price: car.pricePerDay ?? car.price ?? null,
    image: Array.isArray(car.images) && car.images.length > 0 ? car.images[0] : car.image,
    features: Array.isArray(car.features) ? car.features : [],
  };
}

function publicCars() {
  return readJson("cars")
    .filter((car) => car.isVisible !== false)
    .map(asPublicCar);
}

function publicBundle() {
  return {
    site: readJson("site"),
    faq: readJson("faq").filter((item) => item.isVisible !== false),
    directions: readJson("directions").filter((item) => item.isVisible !== false),
    contacts: readJson("contacts"),
  };
}

function jsGlobal(name, value) {
  return `window.${name} = ${JSON.stringify(value)};\n`;
}

function uploadSection(req) {
  const raw = String(req.body.section || req.query.section || "general").toLowerCase();
  return uploadSections.has(raw) ? raw : "general";
}

function safeFileName(file) {
  const ext = path.extname(file.originalname).toLowerCase();
  const base = path
    .basename(file.originalname, ext)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return `${Date.now()}-${base || "image"}${ext}`;
}

const upload = multer({
  storage: multer.diskStorage({
    destination(req, file, cb) {
      const section = uploadSection(req);
      const targetDir = path.join(uploadRoot, section);
      fs.mkdirSync(targetDir, { recursive: true });
      cb(null, targetDir);
    },
    filename(req, file, cb) {
      cb(null, safeFileName(file));
    },
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter(req, file, cb) {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!allowedExtensions.has(ext) || !allowedMimeTypes.has(file.mimetype)) {
      cb(new Error("Only jpg, jpeg, png and webp images are allowed"));
      return;
    }
    cb(null, true);
  },
});

app.get("/assets/js/cars.js", (req, res, next) => {
  try {
    res.type("application/javascript").send(jsGlobal("BATUMI_CARS", publicCars()));
  } catch (error) {
    next(error);
  }
});

app.get("/assets/js/main.js", (req, res, next) => {
  try {
    const mainJs = fs.readFileSync(path.join(assetDir, "js", "main.js"), "utf8");
    res.type("application/javascript").send(`${jsGlobal("BATUMI_PUBLIC", publicBundle())}${mainJs}`);
  } catch (error) {
    next(error);
  }
});

app.get("/data/:file", (req, res, next) => {
  try {
    const entry = Object.entries(dataFiles).find(([, file]) => file === req.params.file);
    if (!entry) {
      res.status(404).json({ error: "Unknown data file" });
      return;
    }
    res.sendFile(dataPath(entry[0]));
  } catch (error) {
    next(error);
  }
});

app.post("/api/send-telegram", async (req, res) => {
  try {
    console.log("Lead received", req.body);

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      res.status(500).json({ error: "Telegram is not configured" });
      return;
    }

    const name = textField(req.body?.name, 120);
    const phone = textField(req.body?.phone, 80);
    const comment = textField(req.body?.comment, 1200);
    const messenger = textField(req.body?.messenger, 160);
    const car = textField(req.body?.car, 160);
    const startDate = textField(req.body?.startDate, 40);
    const endDate = textField(req.body?.endDate, 40);
    const page = textField(req.body?.page || req.get("referer") || "", 300);
    const dateTime = new Intl.DateTimeFormat("ru-RU", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Tbilisi",
    }).format(new Date());

    if (!name || !phone) {
      res.status(400).json({ error: "Name and phone are required" });
      return;
    }

    const commentLines = [];
    if (car) commentLines.push(`Автомобиль: ${car}`);
    if (messenger) commentLines.push(`Instagram / WhatsApp: ${messenger}`);
    if (startDate || endDate) commentLines.push(`Даты аренды: ${startDate || "-"} - ${endDate || "-"}`);
    if (comment) commentLines.push(comment);

    const message = [
      "Новая заявка с сайта",
      "",
      `Имя: ${name}`,
      `Телефон: ${phone}`,
      `Комментарий: ${commentLines.join("\n") || "-"}`,
      `Страница: ${page || "-"}`,
      `Дата и время: ${dateTime}`,
    ].join("\n");

    console.log("Sending lead to Telegram chat:", chatId);

    await telegramRequest(token, {
      chat_id: chatId,
      text: message,
      disable_web_page_preview: true,
    });
    res.json({ ok: true });
  } catch (error) {
    console.error("Telegram send failed:", error.message);
    res.status(502).json({ error: "Failed to send request" });
  }
});

app.post("/api/admin/login", (req, res) => {
  const { login, password } = req.body || {};
  if (safeCompare(login || "", adminLogin) && safeCompare(password || "", adminPassword)) {
    req.session.isAdmin = true;
    res.json({ ok: true });
    return;
  }
  res.status(401).json({ error: "Invalid login or password" });
});

app.post("/api/admin/logout", requireAdmin, (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});

app.get("/api/admin/me", (req, res) => {
  res.json({ isAdmin: Boolean(req.session?.isAdmin) });
});

app.get("/api/admin/data", requireAdmin, (req, res, next) => {
  try {
    res.json({
      cars: readJson("cars"),
      site: readJson("site"),
      faq: readJson("faq"),
      directions: readJson("directions"),
      contacts: readJson("contacts"),
    });
  } catch (error) {
    next(error);
  }
});

app.put("/api/admin/:resource", requireAdmin, (req, res, next) => {
  try {
    const resource = req.params.resource;
    if (!dataFiles[resource]) {
      res.status(404).json({ error: "Unknown resource" });
      return;
    }
    writeJson(resource, req.body);
    res.json({ ok: true, resource });
  } catch (error) {
    next(error);
  }
});

app.post("/api/admin/upload", requireAdmin, upload.single("image"), (req, res) => {
  if (!req.file) {
    res.status(400).json({ error: "Image is required" });
    return;
  }
  const section = uploadSection(req);
  res.json({
    ok: true,
    path: `/uploads/${section}/${req.file.filename}`,
  });
});

app.use("/assets", express.static(assetDir, { fallthrough: false }));
app.use("/uploads", express.static(uploadRoot, { fallthrough: false }));
app.use("/TXT", express.static(txtDir, { fallthrough: false }));
app.use("/admin", express.static(adminDir, { fallthrough: false }));
app.use("/catalog", express.static(path.join(rootDir, "catalog"), { fallthrough: false }));

app.get("/", (req, res) => res.sendFile(path.join(rootDir, "index.html")));
app.get("/index.html", (req, res) => res.sendFile(path.join(rootDir, "index.html")));
app.get("/catalog", (req, res) => res.sendFile(path.join(rootDir, "catalog", "index.html")));
app.get("/catalog/", (req, res) => res.sendFile(path.join(rootDir, "catalog", "index.html")));

app.use((error, req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }
  res.status(500).json({ error: error.message || "Server error" });
});

app.listen(port, () => {
  console.log(`Simon Car Rental is running at http://127.0.0.1:${port}`);
  console.log(`Open catalog: http://127.0.0.1:${port}/catalog/index.html`);
});
