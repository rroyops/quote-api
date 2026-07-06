<div align="center">

# Quote API

A small REST API serving inspirational/programming quotes — built as a real backend for the `quote-of-the-day` Android app, not a wrapper around a third-party service.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)

</div>

## 📖 Overview

This is the backend half of the `quote-of-the-day` project pair. It's intentionally simple — JSON file storage instead of a database — because the point of this project was learning how a client and server actually talk to each other over HTTP, not database design (that comes in `expensewise-api` and `taskflow-api` later in the roadmap).

## ✨ Features

- List all quotes, with optional `?category=` filter
- Get one random quote, with optional category scoping
- Get a single quote by id
- Submit a new quote (`POST`)
- Input validation on submission (rejects missing fields with a 400)
- Integration tests covering every endpoint (Jest + Supertest)

## 🏗️ Architecture

```
server.js              → starts the HTTP listener
src/app.js             → builds the Express app (separated from server.js so tests
                          can spin up an app instance without opening a real port)
src/routes/quotes.js   → maps URLs to controller functions, no logic here
src/controllers/       → actual logic: reading/writing quotes, validation
src/data/quotes.json   → the "database" for now
```

Splitting `app.js` from `server.js` is a small but real pattern: it means the test suite can `require('../app')` and get a fully working Express app to test against, without needing a live port — which is exactly what `src/__tests__/quotes.test.js` does.

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express
- **Testing:** Jest + Supertest
- **Storage:** JSON file (v1) — will move to a real database in a future revision

## 🚀 Getting Started

### Prerequisites
- Node.js 18+

### Installation
```bash
git clone https://github.com/rroyops/quote-api.git
cd quote-api
npm install
```

### Running
```bash
npm start
```
API will be live at `http://localhost:3000`.

### Running tests
```bash
npm test
```

## 📡 API Reference

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Health check |
| GET | `/api/quotes` | List all quotes (optional `?category=`) |
| GET | `/api/quotes/random` | One random quote (optional `?category=`) |
| GET | `/api/quotes/:id` | Get a specific quote |
| POST | `/api/quotes` | Submit a new quote (`text`, `author`, `category`) |

## 🗺️ Roadmap

- [x] Core CRUD + random endpoint (v1)
- [ ] Replace JSON file storage with a real database (SQLite or PostgreSQL)
- [ ] Add pagination to `GET /api/quotes`
- [ ] Add rate limiting on `POST`
- [ ] Deploy to a free-tier host (Render/Railway) so the Android app can hit it from a real device, not just an emulator

## 🧠 What I Learned

Registering `/random` before `/:id` in the router mattered more than I expected — Express matches routes in the order they're declared, so `/random` would otherwise get swallowed by the `/:id` pattern and treated as an invalid id. It's a small thing, but it's the kind of ordering bug that's easy to introduce and easy to miss without a test that specifically hits `/random`.

## 🤝 Contributing

Personal learning project — issues and suggestions welcome.

## 📄 License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for details.
