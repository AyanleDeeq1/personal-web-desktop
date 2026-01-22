import { WS_URL, API_KEY, WS_CHANNEL } from './chatConfig.js'
const MESSAGE_CACHE_KEY = 'chat_messages'
/**
 * ChatApp is a small WebSocket-based chat client UI.
 * It renders either a username form (first run) or the chat UI,
 * connects to a WebSocket server, sends messages, and displays
 * the latest received messages.
 */
export class ChatApp {
  /**
   * Creates a new ChatApp instance.
   * Initializes all DOM elements, internal state, and event listeners.
   */
  constructor () {
    this.title = 'Chat App'
    this.ChatAppContentE = document.createElement('div')
    this.ChatAppContentE.className = 'chat-content-area'
    this.UserInfoArea = document.createElement('div')

    // user form to provide name
    this.UserInfoArea.className = 'user-info'
    this.UserForm = document.createElement('form')
    this.UserForm.className = 'user-form'
    this.userNameLabel = document.createElement('label')
    this.userNameLabel.innerText = 'Provide user name: '
    this.userNameInput = document.createElement('input')
    this.submitUserName = document.createElement('button')
    this.submitUserName.innerText = 'submit'
    this.UserForm.append(this.userNameLabel, this.userNameInput, this.submitUserName)
    this.UserInfoArea.appendChild(this.UserForm)

    // chat header
    this.chatHeader = document.createElement('div')
    this.chatHeader.className = 'chat-header'
    this.statusE = document.createElement('div')
    this.statusE.className = 'chat-status'
    this.changeUsername = document.createElement('button')
    this.changeUsername.innerText = 'change username'

    // message area where messages displayed
    this.messageArea = document.createElement('div')
    this.messageArea.className = 'message-area'
    this.senderArea = document.createElement('div')
    this.senderArea.className = 'sender-area'
    this.dataArea = document.createElement('div')
    this.senderName = document.createElement('h4')
    this.dataArea.className = 'data-area'
    this.message = document.createElement('p')
    this.senderArea.append(this.senderName)
    this.dataArea.append(this.message)

    // user write message here
    this.inputArea = document.createElement('div')
    this.inputArea.className = 'input-area'
    this.inputField = document.createElement('textarea')
    this.submitBtn = document.createElement('button')
    this.submitBtn.className = 'sumbit-msg'

    // emoji button
    this.emojiBtn = document.createElement('button')
    this.emojiBtn.type = 'button'
    this.emojiBtn.textContent = '😀'
    this.emojiBtn.className = 'emoji-toggle'

    // Emoji popup panel
    this.emojiPanel = document.createElement('div')
    this.emojiPanel.className = 'emoji-panel'
    this.emojiPanel.style.display = 'none'
    this.addImagiesAndCreateEmojiBtn()
    // listen to emoji button
    this.emojiBtn.addEventListener('click', () => {
      const isHidden = this.emojiPanel.style.display === 'none'
      this.emojiPanel.style.display = isHidden ? 'grid' : 'none'
    })

    // append elemets to input area input
    this.inputArea.append(this.inputField, this.emojiBtn, this.emojiPanel, this.submitBtn)
    this.messages = []
    this.userName = null
    this.socket = null

    // save username so it persist whe the app is reopened
    this.UserForm.addEventListener('submit', (e) => {
      e.preventDefault()
      const n = this.userNameInput.value.trim()
      if (!n) return
      localStorage.setItem('userName', n)
      this.userName = n
      this.renderChat()
    })

    // listen user chat
    this.submitBtn.addEventListener('click', () => {
      const userMsg = this.inputField.value.trim()
      if (!userMsg) return
      const message = {
        type: 'message',
        data: userMsg,
        username: this.userName,
        channel: WS_CHANNEL,
        key: API_KEY
      }
      const userMessage = JSON.stringify(message)
      // send message only if the websocket is connected and ready
      if (!this.socket || this.socket.readyState !== WebSocket.OPEN) {
        console.log('server is not ready')
        return
      }
      this.socket.send(userMessage)
      this.inputField.value = ''
    })

    this.changeUsername.addEventListener('click', () => {
      const input = window.prompt('Provide new username:', this.userName ?? '')
      if (input === null) return // cancelled
      const user = input.trim()
      if (!user) return
      localStorage.setItem('userName', user)
      this.userName = user
    })
  }

  /**
   * Starts the app:
   * - Reads username from localStorage
   * - Renders either the username form or the chat UI
   * @returns {void}
   */
  start () {
    const userName = localStorage.getItem('userName')
    if (userName === null) {
      this.renderUSerInfo()
    } else {
      this.userName = userName
      this.renderChat()
    }
  }

  /**
   * Renders the username input form.
   * @returns {void}
   */
  renderUSerInfo () {
    this.ChatAppContentE.innerHTML = ''
    this.ChatAppContentE.append(this.UserInfoArea)
  }

  /**
   * Renders the chat UI and initiates the WebSocket connection.
   * @returns {void}
   */
  renderChat () {
    this.ChatAppContentE.innerHTML = ''
    this.chatHeader.innerHTML = ''
    this.chatHeader.append(this.statusE, this.changeUsername)
    this.ChatAppContentE.append(this.chatHeader, this.messageArea, this.inputArea)

    // read the cached messages from the local storage
    const cached = localStorage.getItem(MESSAGE_CACHE_KEY)
    if (cached) {
      try {
        this.messages = JSON.parse(cached)
        this.rendermessges()
      } catch {
        this.messages = []
      }
    }
    this.connect()
  }

  /**
   * Opens a WebSocket connection and registers event handlers
   * for open/error/close/message.
   * @returns {void}
   */
  connect () {
    this.socket = new WebSocket(WS_URL)
    this.socket.onopen = () => {
      this.statusE.classList.add('online')
    }

    this.socket.onerror = () => {
      this.statusE.classList.remove('online')
    }

    this.socket.onclose = () => {
      this.statusE.classList.remove('online')
    }

    this.socket.onmessage = (e) => {
      const message = JSON.parse(e.data)
      switch (message.type) {
        case 'heartbeat':
          break
        case 'notification':
        case 'message':
          // handle both server notitication and user message the same way.
          this.handleMessage(message)
          this.rendermessges()
          break
        default:
      }
    }
  }

  /**
   * Converts an incoming WebSocket message into a UI message object
   * and stores it in the messages array.
   * @param {{username?: string, data?: string}} msg - Incoming message payload.
   * @returns {void}
   */
  handleMessage (msg) {
    const user = msg.username
    const msgData = msg.data
    const userMsg = {
      username: user,
      data: msgData,
      time: new Date().toLocaleTimeString()
    }
    this.messages.push(userMsg)

    // cach last 20 messages
    this.messages = this.messages.slice(-20)
    // Save to localStorage
    localStorage.setItem(MESSAGE_CACHE_KEY, JSON.stringify(this.messages))
  }

  /**
   * Renders the latest 20 messages to the message area and auto-scrolls to bottom.
   * @returns {void}
   */
  rendermessges () {
    this.messageArea.innerHTML = ''

    // show latest 20 messages recieved since the app started
    const latest20 = this.messages.slice(-20)

    for (let i = 0; i < latest20.length; i++) {
      const msg = latest20[i]
      const messageRow = document.createElement('div')
      messageRow.className = 'message-row'

      const senderArea = document.createElement('div')
      senderArea.className = 'sender-area'
      const senderName = document.createElement('h4')
      senderName.innerText = msg.username

      // redender timestamp
      const timeEl = document.createElement('span')
      timeEl.className = 'message-time'
      timeEl.innerText = msg.time
      senderArea.append(senderName, timeEl)

      const dataArea = document.createElement('div')
      let messageText = null
      dataArea.className = 'data-area'
      if (msg.data.includes('```')) {
        const cleanedMessage = msg.data
          .replace(/^```[\w-]*\n?/, '')
          .replace(/```$/, '')
        messageText = document.createElement('pre')
        messageText.innerText = cleanedMessage
      } else {
        messageText = document.createElement('p')
        messageText.innerText = msg.data
      }
      dataArea.append(messageText)

      messageRow.append(senderArea, dataArea)
      this.messageArea.appendChild(messageRow)
    }
    // auto scroll
    this.messageArea.scrollTop = this.messageArea.scrollHeight
  }

  /**
   * Closes the WebSocket connection and removes event handlers.
   * Call this when the window/app is closing.
   * @returns {void}
   */
  destroy () {
    if (!this.socket) return
    this.socket.onopen = null
    this.socket.onmessage = null
    this.socket.onerror = null
    this.socket.onclose = null

    if (this.socket.readyState === WebSocket.OPEN || this.socket.readyState === WebSocket.CONNECTING) {
      this.socket.close(1000, 'chat window closed')
    }
    this.socket = null
  }

  /**
   * creates emojis
   */
  addImagiesAndCreateEmojiBtn () {
    const emojis = ['😊', '😂', '🤣', '❤️', '😍', '👍', '🙌', '👌', '😎', '😭', '🤡']
    for (const emoji of emojis) {
      const btn = document.createElement('button')
      btn.type = 'button'
      btn.value = emoji
      btn.className = 'emoji-item'
      btn.textContent = emoji

      btn.addEventListener('click', () => {
        this.inputField.value += emoji
        this.inputField.focus()
        this.emojiPanel.hidden = true
      })
      this.emojiPanel.appendChild(btn)
    }
  }
}
