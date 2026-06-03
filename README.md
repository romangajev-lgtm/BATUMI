# Simon Car Rental

## Local run

Run the site and API from one Express server:

```bash
node server.js
```

Open the catalog through Express:

```text
http://127.0.0.1:3000/catalog/index.html
```

Do not use `file://`, Live Server, Vite preview, or port `4173` for booking tests. The booking form sends requests to the relative endpoint:

```text
/api/send-telegram
```

Telegram credentials are read only on the server from `.env`:

```env
TELEGRAM_BOT_TOKEN=...
TELEGRAM_CHAT_ID=...
```
