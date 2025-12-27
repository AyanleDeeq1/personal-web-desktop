import { Desktop } from './desktop.js'
const powerBtn = document.getElementById('on-off')
const icons = document.getElementById('icons')
const desktop = document.getElementById('desktop')

function ToggleSCreen () {
    console.log('clicked')
    powerBtn.classList.toggle('on')
    desktop.classList.toggle('on')
    icons.hidden = !desktop.classList.contains('on')
}

powerBtn.addEventListener('click', ToggleSCreen)
new Desktop(desktop)
