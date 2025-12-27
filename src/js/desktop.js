import { Window } from './window.js'

export class Desktop {
  constructor (destopEl) {
    this.destopEl = destopEl
    this.windows = []
    this.topZIndex = 0

    this.memeoryGame = document.getElementById('memory-game')
    this.show = document.getElementById('quiz-game')
    this.p = document.getElementById('sh')

    this.memeoryGame.addEventListener('click', (e) => {
      e.preventDefault()
      this.createWindow('hello')
    })
  }

  createWindow(title) {
    const offset = 20
    const StackSize = 8
    const stackOffset = 20
    const newWindow = new Window(title,
      () => this.removeWindow(newWindow),
      () => this.focusOnWindow(newWindow)
    )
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
  }

  removeWindow (win) {
    this.windows = this.windows.filter(w => w !== win)
  }

  focusOnWindow (win) {
    this.topZIndex += 1
    win.setZIndex(this.topZIndex)
  }
}
