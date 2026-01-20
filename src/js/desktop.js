import { Window } from './window.js'
import { MemoryGame } from './memoryGame.js'
import { ChatApp } from './chatApp.js'
import { TodoApp } from './todoApp.js'

/**
 * Callback fired when a window is closed.
 * @callback AppOnClose
 * @returns {void}
 */

/**
 * Callback fired when a window is focused (clicked).
 * @callback WindowOnFocus
 * @returns {void}
 */

/**
 * Callback fired when dragging starts from the window title bar.
 * @callback WindowOnDragStart
 * @param {Window} win - The window being dragged.
 * @param {DragEvent} event - The dragstart event (or the event passed from Window).
 * @returns {void}
 */

/**
 * Desktop environment that launches apps into draggable windows.
 * - Creates windows for MemoryGame, ChatApp, TodoApp
 * - Manages z-index focusing
 * - Handles dragging windows within the desktop container
 */
export class Desktop {
  constructor (destopEl) {
    this.destopEl = destopEl
    this.windows = []
    this.topZIndex = 0
    this.draggedWindow = null
    this.dragOffsetX = null
    this.dragOffsetY = null
    this.appTitle = null

    this.memeoryGame = document.getElementById('memory-game')
    this.chatIcon = document.getElementById('chat')
    this.todoApp = document.getElementById('todo-app')
    this.p = document.getElementById('sh')

    this.memeoryGame.addEventListener('click', (e) => {
      e.preventDefault()
      const memeoryGame = this.createMemoryGame()
      const memoryGameTitle = memeoryGame.title
      const memeryWindow = this.createWindow(memoryGameTitle)
      this.focusOnWindow(memeryWindow)
      memeoryGame.startGame()
      memeryWindow.addApp(memeoryGame.AppContentE)
      memeoryGame.focusOnFirstCArd()
    })

    this.chatIcon.addEventListener('click', (e) => {
      e.preventDefault()
      const chatApp = this.createChatApp()
      console.log(chatApp)
      const title = chatApp.title
      const quizWindow = this.createWindow(title, () => chatApp.destroy())
      this.focusOnWindow(quizWindow)
      chatApp.start()
      quizWindow.addApp(chatApp.ChatAppContentE)
    })

    this.todoApp.addEventListener('click', (e) => {
      e.preventDefault()
      const todo = this.createTodoApp()
      console.log(todo)
      const todoTitle = todo.title
      const todoWindow = this.createWindow(todoTitle)
      this.focusOnWindow(todoWindow)
      todo.start()
      todoWindow.addApp(todo.appContentE)
    })

    destopEl.addEventListener('dragover', (event) => {
      event.preventDefault()
      console.log('drag over')
      if (!this.draggedWindow) return
      const rect1 = this.destopEl.getBoundingClientRect()
      const insideDeskX = event.clientX - rect1.left
      const insideDeskY = event.clientY - rect1.top

      const newX = insideDeskX - this.dragOffsetX
      const newY = insideDeskY - this.dragOffsetY
      this.draggedWindow.updatePosition(newX, newY)
    })

    destopEl.addEventListener('drop', (event) => {
      console.log('dropped')
      event.preventDefault()
      this.draggedWindow = null
    })
  }

  /**
   * Factory: create a new ChatApp instance.
   * @returns {ChatApp} return the caht isntance
   */
  createChatApp () {
    return new ChatApp()
  }

  /**
   * Factory: create a new MemoryGame instance.
   * @returns {MemoryGame} return created memoryGame instance.
   */
  createMemoryGame () {
    return new MemoryGame()
  }

  /**
   * Factory: create a new TodoApp instance.
   * @returns {TodoApp} retutn todo isntance.
   */
  createTodoApp () {
    return new TodoApp()
  }

  /**
   * Create and show a new window, place it near the center with stacking offsets,
   * register close/focus/drag callbacks, and add it to the window list.
   * @param {string} title - Window title.
   * @param {AppOnClose} [appOnClose] - Optional cleanup callback when window closes.
   * @returns {Window} The created window.
   */
  createWindow (title, appOnClose) {
    const offset = 20
    const StackSize = 8
    const stackOffset = 20
    const newWindow = new Window(title,
      () => {
        if (appOnClose) appOnClose()
        this.removeWindow(newWindow)
      },
      () => this.focusOnWindow(newWindow),
      (win, event) => this.dragg(win, event)
    )

    // this.focusOnWindow(newWindow)
    newWindow.showWindow(this.destopEl)
    newWindow.windowContainer.style.visibility = 'hidden'
    const desktopWidth = this.destopEl.offsetWidth
    console.log(desktopWidth)

    // compute how many windows each stack contains
    const count = this.windows.length
    const stepIdex = count % StackSize
    const stackIndex = Math.floor(count / StackSize)

    console.log(stepIdex, stackIndex)
    const ofsettInSTack = stepIdex * offset
    const newSTackoffset = stackIndex * stackOffset
    // get the desktop and window measurements
    const desktopHeight = this.destopEl.offsetHeight
    const windowWidth = newWindow.windowContainer.offsetWidth
    const windowHeight = newWindow.windowContainer.offsetHeight
    // calculate the center
    const CenterX = (desktopWidth - windowWidth) / 2
    const CenterY = (desktopHeight - windowHeight) / 2
    // now every stack is 8 windows
    // after 8 windows new stack startsgit
    const x = CenterX + ofsettInSTack - newSTackoffset
    console.log('x: ', windowWidth)
    const y = CenterY + ofsettInSTack
    console.log('y: ', windowWidth)

    // update and push window int he windows list
    newWindow.updatePosition(x, y)
    newWindow.windowContainer.style.visibility = 'visible'
    this.windows.push(newWindow)
    return newWindow
  }

  /**
   * Remove a window from the internal list (does not destroy DOM by itself).
   * @param {Window} win window to be remove.
   * @returns {void}
   */
  removeWindow (win) {
    this.windows = this.windows.filter(w => w !== win)
  }

  /**
   * Bring a window to front by increasing z-index.
   * @param {Window} win window to be focus on.
   */
  focusOnWindow (win) {
    this.topZIndex += 1
    win.setZIndex(this.topZIndex)
  }

  /**
   * Start dragging a window by computing the pointer offset to the window origin.
   * Used by the Window title bar drag handler.
   * @param {Window} win
   * @param {DragEvent} event
   * @returns {void}
   */

  dragg (win, event) {
    this.focusOnWindow(win)
    this.draggedWindow = win
    const desktopRect = this.destopEl.getBoundingClientRect()
    const mouseX = event.clientX - desktopRect.left
    const mouseY = event.clientY - desktopRect.top

    const style = window.getComputedStyle(win.windowContainer, null)
    const startX = parseInt(style.getPropertyValue('left'), 10)
    const startY = parseInt(style.getPropertyValue('top'), 10)
    this.dragOffsetX = mouseX - startX
    this.dragOffsetY = mouseY - startY
  }
}
