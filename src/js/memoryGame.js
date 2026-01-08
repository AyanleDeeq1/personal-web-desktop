export class MemoryGame {
  constructor () {
    this.title = 'Memery Game'
    this.AppContentE = document.createElement('div')
    this.AppContentE.className = 'app-content'
    this.resultE = document.createElement('div')
    this.resultE.className = 'result-section'
    this.cards = []
    this.cardValues = [
      {key: 'trumpet', img: '/cards/trumpet.png'},
      {key: 'trumpet', img: '/cards/trumpet.png'},
      {key: 'bicycle', img: '/cards/bicycle.png'},
      {key: 'bicycle', img: '/cards/bicycle.png'},
      {key: 'cap', img: '/cards/cap.png'},
      {key: 'cap', img: '/cards/cap.png'},
      {key: 'couple', img: '/cards/couple.png'},
      {key: 'couple', img: '/cards/couple.png'},
      {key: 'microphone', img: '/cards/microphone.png'},
      {key: 'microphone', img: '/cards/microphone.png'},
      {key: 'ping-pong', img: '/cards/ping-pong.png'},
      {key: 'ping-pong', img: '/cards/ping-pong.png'},
      {key: 'ribbon', img: '/cards/ribbon.png'},
      {key: 'ribbon', img: '/cards/ribbon.png'},
      {key: 'sos', img: '/cards/sos.png'},
      {key: 'sos', img: '/cards/sos.png'}
    ]
    this.flippedCards = []
    this.lock = false
  }

  startGame () {
    this.gameBoard = document.createElement('div')
    this.gameBoard.className = 'game-board'
    this.tries = document.createElement('h4')
    this.result = document.createElement('h4')
    let resultCount = 0
    let triesCount = 0
    this.result.innerText = 'Result: ' + resultCount
    this.tries.innerText = 'tries: ' + triesCount
    const SIZE = 16
    this.gameBoardItems = null
    for (let i = 0; i < SIZE; i++) {
      const card = document.createElement('button')
      card.className = 'cards'
      const backOfCardImg = document.createElement('img')
      backOfCardImg.src = 'cards/fisheye.png'
      backOfCardImg.className = 'backside-card'
      card.appendChild(backOfCardImg)
      card.addEventListener('click', () => {
        console.log(this.flippedCards.length)
        console.log(this.lock)
        if (this.lock) {
          return
        }
        this.flipCard(card)
        this.flippedCards.push(card)
        if (this.flippedCards.length === 2) {
          triesCount += 1
          this.tries.innerText = 'tries: ' + triesCount
          this.lock = true
          const matchs = this.compare(this.flippedCards)
          console.log("matches: ", matchs)
          if (matchs) {
            this.deactivateCArd(this.flippedCards)
            this.flippedCards = []
            this.lock = false
            resultCount += 1
            this.result.innerText = 'Result: ' + resultCount
          }
          else {
            setTimeout(() => {
              this.flipBack(this.flippedCards)
              this.flippedCards = []
              this.lock = false
            }, 2000)
          }
        }
      })

      this.cards.push(card)
      this.gameBoard.append(card)
    }
    this.resultE.append(this.result, this.tries)
    this.AppContentE.append(this.gameBoard, this.resultE)
    const shuffled = this.prepareCardValues()
    this.assignValuesToCard(shuffled)
    console.log(this.flippedCards.length)
    console.log(this.lock)
  }

  prepareCardValues () {
    let arrayIndex = this.cardValues.length
    console.log("the number of  objects: ", arrayIndex)
    const shuffledArray = Array.from(this.cardValues)
    while (arrayIndex !== 0) {
      const randIndex = Math.floor(Math.random() * arrayIndex)
      arrayIndex--
      [shuffledArray[arrayIndex], shuffledArray[randIndex]] = [shuffledArray[randIndex], shuffledArray[arrayIndex]]
    }
    return shuffledArray
  }

  assignValuesToCard (shuffledArray) {
    for (let i = 0; i < this.cards.length; i++) {
      this.cards[i].dataset.key= shuffledArray[i].key
      console.log('sdfsdasdf: ',this.cards[i].dataset.key= shuffledArray[i].key)
      this.cards[i].dataset.img = shuffledArray[i].img
    }
  }

  flipCard (card) {
    card.innerHTML = ''
    const img = document.createElement('img')
    img.src = card.dataset.img
    img.alt = card.dataset.key
    img.className = 'card-image'
    card.appendChild(img)
  }

  lockBoord () {
    this.lock = true
  }

  compare (flipCard) {
    const valueOfCard1 = flipCard[0].dataset.key

    const valueOfCard2 = flipCard[1].dataset.key
    console.log(valueOfCard1)
    console.log(valueOfCard2)

    if (valueOfCard1 === valueOfCard2) {
      console.log('matched')
      return true
    }
    console.log('not match')
    return false
  }

  flipBack (flipCards) {
    flipCards.forEach(card => {
      card.innerHTML = ''
      const backImg = document.createElement('img')
      backImg.src = '/cards/fisheye.png'
      backImg.className = 'backside-card'
      card.appendChild(backImg)
    });
  }

  deactivateCArd (matchedCard) {
    matchedCard[0].disabled = true
    matchedCard[1].disabled = true
  }
}
