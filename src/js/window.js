export class Window {
  constructor (title, onclose, onfocus) {
    this.onclose = onclose
    this.onfocus = onfocus
    // created the window elements
    this.windowContainer = document.createElement('div')
    this.windowContainer.className = 'window-container'
    this.titlebar = document.createElement('div')
    this.titlebar.className = 'title-bar'
    this.titleEl = document.createElement('span')
    this.titleEl.innerText = title
    this.closeBtn = document.createElement('button')
    this.closeBtn.innerText = 'X'
    // create title bar
    this.titlebar.append(this.titleEl, this.closeBtn)
    this.windowContentE = document.createElement('div')
    this.windowContentE.className = 'window-content'
    // create the whole window
    this.windowContainer.append(this.titlebar, this.windowContentE)

    this.closeBtn.addEventListener('click', () => {
      this.closeWindow()
    })
    this.windowContainer.addEventListener('mousedown', () => {
      if (this.onfocus) {
        this.onfocus()
      }
    })
  }

  /**
   * function that reders window
   * @param {HTMLElement} parentE desktop content area
   */
  showWindow (parentE) {
    parentE.appendChild(this.windowContainer)
  }

  /**
   * the position to append the window
   * @param {number} x top
   * @param {number} y left
   */
  updatePosition (x, y) {
    this.windowContainer.style.left = x + 'px'
    this.windowContainer.style.top = y + 'px'
  }

  /**
   * fucntion that close window and nofity desktop
   */
  closeWindow () {
    this.windowContainer.remove()
    if (this.onclose) {
      this.onclose()
    }
  }

  /**
   * function that set the index number
   * @param {number} num Z-index number
   */
  setZIndex (num) {
    this.windowContainer.style.zIndex = num
  }
}
