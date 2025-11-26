# Viber Bot (Node.js)

This is a simple Viber chatbot built with Node.js, based on the `viber-bot` library.

- Replies to incoming messages with text and keyboard
- Supports HTTPS with webhook
- Loads sensitive configuration from a `.env` file

---

## Installation

```bash
git clone https://github.com/your-username/your-repo.git
cd your-repo
npm install
```

---

## Configuration

1. Create your `.env` file:

```bash
cp .env.example .env
```

2. Add your real values:

```
VIBER_AUTH_TOKEN=your_token_here
WEBHOOK_URL=https://yourserver.com/webhook
```

3. Place your SSL keys inside the `keys/` folder:

```
keys/server.key
keys/server.crt
keys/server.ca.pem
```

*(These files should NEVER be uploaded to GitHub.)*

---

## Run

```bash
npm start
```

---

## Security Notes

- Never upload your `.env` file or the `keys/` folder.
- Always use a proper `.gitignore` file.

---

## License

MIT
