export class Window {
  constructor (title) {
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
  }

  showWindow (parentE) {
    parentE.appendChild(this.windowContainer)
  }
}
