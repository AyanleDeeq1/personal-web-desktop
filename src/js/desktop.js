import { Window } from './window.js'

export class Desktop {
    constructor (destopEl)   {
        this.destopEl = destopEl
        this.windows = []

        this.memeoryGame = document.getElementById('memory-game')

        this.memeoryGame.addEventListener('dblclick', (e) => {
            e.preventDefault()
            console.log("desktop clikce")
            this.createWindow("hello")
        })
        
    }

    createWindow(title) {
        const newWindow = new Window(title)
        this.windows.push(newWindow)
        newWindow.showWindow(this.destopEl)
    }
}