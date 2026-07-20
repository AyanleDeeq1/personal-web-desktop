# Personal Web Desktop (PWD)

A browser-based desktop environment built with **Vanilla JavaScript**. The application allows users to launch and interact with multiple draggable application windows within a single-page application (SPA).

The desktop includes three built-in applications:

- Memory Game
- WebSocket Chat
- Task Manager

![Personal Web Desktop Screenshot](./screenshot.png)

---

## Features

### Window Manager

- Single Page Application (SPA)
- Launch multiple applications simultaneously
- Open multiple instances of the same application
- Draggable desktop windows
- Automatic window focus management (the active window is always brought to the front)
- Close windows individually
- Desktop-style application launcher

### Memory Game

- Run multiple games simultaneously
- Keyboard accessible
  - Arrow keys to navigate between cards
  - Enter to flip cards
- High score list stored in Local Storage
- "Play Again" functionality after completing a game

### WebSocket Chat

- Real-time messaging using WebSockets
- Connects to a public WebSocket server
- Run multiple chat windows simultaneously
- Username persisted in Local Storage
- Displays the latest 20 chat messages
- Caches recent message history locally
- Emoji support
- Code block rendering using `<pre>`
- Change username at any time

### Task Manager

- Personal task list for each user
- Username stored in Local Storage
- Tasks persist between browser sessions
- Create new tasks
- Mark tasks as completed
- Delete tasks
- Tasks are filtered by username

---

## Technologies

- Vanilla JavaScript (ES Modules)
- HTML5
- CSS3
- Vite
- WebSocket API
- Local Storage API

---

## Architecture

The project is built as a modular Single Page Application.

Each desktop application (Memory Game, WebSocket Chat, and Task Manager) is implemented as an independent module and displayed inside reusable draggable windows managed by the desktop window manager.

---

## Accessibility

The Memory Game supports keyboard navigation and can be played entirely without a mouse.

- Arrow keys move between cards
- Enter flips the selected card

---

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://gitlab.com/YOUR_USERNAME/personal-web-desktop.git
cd personal-web-desktop
```

> Replace the repository URL with your own GitLab repository URL.

### 2. Configure the environment

Copy the example environment file:

```bash
cp .env.example .env
```

**Windows PowerShell**

```powershell
Copy-Item .env.example .env
```

> **Note**
> The chat application connects to a public WebSocket server intended for frontend applications. The required client configuration is included in `.env.example`.

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in the terminal (typically `http://localhost:5173`).

---

## Available Scripts

### Start the development server

```bash
npm run dev
```

### Run ESLint

```bash
npm run lint
```

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

---

## Environment Variables

The project uses the following Vite environment variables:

```env
VITE_WS_URL=
VITE_CHAT_API_KEY=
VITE_CHAT_CHANNEL=
```

The required development values are already provided in `.env.example`.

---

## Project Goals

This project demonstrates:

- Object-oriented JavaScript
- Modular frontend architecture
- DOM manipulation
- Browser storage using Local Storage
- Real-time communication with WebSockets
- Window management and drag-and-drop interactions
- Keyboard accessibility

---

## Future Improvements

Potential future enhancements include:

- Window minimize and maximize support
- Remember window positions between sessions
- Desktop themes
- Touch support for mobile devices
- Additional desktop applications
- Automated testing
- Continuous Integration (CI)
- Live deployment

---
