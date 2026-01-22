# A3 SPA
# Personal Web Desktop (PWD)

A single-page web applicatation where you can open multiple draggable windows(apps) inside the page.
Included Apps: **Memory Game**, **Websocket Chat**, and a **Todo APP (F5: an additional window application)**

![PWD Screenshot](./screenshot.png)

## Features

### Desktop (Window Manager)
- **Single Page Application** (SPA)
- Open multiple windows
- Windows are draggable insode the desktop.
- Apps open by clicking (Single click) icons on the desktop.
- Each window have **top bar** with closing button.
- clicking or dragging window git it **focus**.
- Focused window is always on the top.

### Memory Game
- Multiple memory games can run simultaneously.
- **Keyboard accessibility**: play using arrow keys to move focus + Enter to flip a card.
- Extend feature:
    - **High-score list** stored in localstorage (top lowest tries).
    - **Play again** button after finishing

### Chat (Websockets)
- conncted to a central Websocket Server.
- Multiple chat windows can run simultaneously.
- First time opening: promts for **username**
- Username is stored in localstorage and persists between restarts.
- sending message using textarea
- show the **latest 20 messages** since opened.

### Chat enhancements (Opetional F6)
- **Caching message history**: last 20 messages stored in localstorage.
- **Emoji supprot**
- **Code support**: render message ``` as code blocks using `<pre>`.
- **Change username**: click a button, promt the new username and update localstorage and current username.

### Todo App (Additonal window application)
- Username stored in localstorage.
- Tasks stored in localstorage and filtered per user.
- Create task, toggle done state, and delete tasks

## How to run
1. clone the the repo
2. Install dependencies:
   ```bash
   npm install
3. start the development server
    ```bash
   npm run dev
4. Linting
    ```bash
   npm run lint
5. Run production buld
    ```bash
   npm run build
6. Run Production Version
    ```bash
    npm run http-server dist
        


