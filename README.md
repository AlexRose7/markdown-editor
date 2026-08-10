# Markdown Live Editor
[![Maintainability](https://qlty.sh/gh/AlexRose7/projects/markdown-editor/maintainability.svg)](https://qlty.sh/gh/AlexRose7/projects/markdown-editor)

A web-based Markdown editor with a live preview and real-time sync across clients. You type
Markdown in the left pane and see the rendered result in the right one as you go. Open the page in
two tabs and both stay in sync — every keystroke is broadcast over a WebSocket connection.

---

## Features

- Split-pane editor with instant Markdown rendering
- Real-time sync between all connected clients over Socket.IO
- Shared document state on the server, so a client joining late receives the current text
- Live connection indicator (connecting / connected / disconnected)
- Headings, lists, bold and italic, blockquotes, inline and block code, tables
- Dark UI, no build step, no framework

---

## Tech stack

| Layer | Technologies |
|-------|--------------|
| Server | Node.js, Express 5, Socket.IO 4 |
| Client | Vanilla JavaScript, HTML, CSS (custom properties, no preprocessor) |
| Rendering | marked.js, loaded from a CDN |

---

## How it works

```
   tab A ──── input event ────▶ socket.emit('text-change')
                                        │
                                        ▼
                              ┌───────────────────┐
                              │      server       │
                              │  currentText = …  │  in-memory document state
                              └─────────┬─────────┘
                                        │ socket.broadcast.emit('text-update')
                                        ▼
   tab B ◀─── editor.value = text ── renderPreview()
```

Three events carry the whole protocol:

| Event | Direction | Purpose |
|-------|-----------|---------|
| `init` | server → one client | Sends `currentText` to a client that just connected |
| `text-change` | client → server | Reports a local edit; the server stores it |
| `text-update` | server → other clients | Broadcasts the edit to everyone except the sender |

The broadcast deliberately excludes the sender — that client has already rendered its own input, so
echoing the text back would mean overwriting the textarea a user is actively typing in.

Express serves `public/` as static files, and Socket.IO runs on the same HTTP server instance
(`http.createServer(app)`) so the client can reach it at `/socket.io/socket.io.js` without a second
port or any CORS configuration.

---

## Running locally

Requirements: Node.js 18 or newer.

```bash
npm install
node server.js
```

Then open http://localhost:3000

To see the sync in action, open that URL in two tabs and type in either one.

---

## Project structure

```
markdown-editor/
├── server.js           # Express + Socket.IO server, document state, event handlers
├── public/
│   ├── index.html      # Two-pane layout, CDN script tags
│   ├── client.js       # Socket wiring, input listener, marked.parse rendering
│   └── style.css       # Dark theme via CSS custom properties
└── package.json
```

---

## Current state

- **Document state lives in memory.** `currentText` is a module-level variable, so the text
  survives page reloads and new clients while the process runs, but resets to the placeholder on
  restart. There is no file or database persistence.
- **Last write wins.** Two people typing at once will overwrite each other — there is no operational
  transform or CRDT, and an incoming `text-update` replaces the full textarea value, which also
  moves the caret to the end.
- **The port is hardcoded** to `3000` in `server.js` rather than read from the environment.
- `package.json` has no `start` script; the server is launched with `node server.js` directly.
- The interface language is mixed: the page is `lang="ru"` with Russian placeholder and seed text,
  while the UI labels are in English.

---

## Credits

Built from [Build a real-time Markdown Editor with NodeJS](https://github.com/practical-tutorials/project-based-learning?tab=readme-ov-file#javascript)
in the project-based-learning catalog.

Author: Aleksandre Vardosanidze
