
export class MemoryGame {
  constructor () {
    this.title = 'Memery Game'
    this.AppContentE = document.createElement('div')
    this.AppContentE.className = 'app-content'
    this.resultE = document.createElement('div')
    this.resultE.className = 'result-section'
    this.highScoreE = document.createElement('div')
    this.highScoreE.className = 'High-score'
    this.highScoreE.hidden = true
    this.cards = []
    this.gameFinished = false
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
    let highscoreSection = null
    let resultCount = 0
    let triesCount = 0
    this.result.innerText = 'Result: ' + resultCount
    this.tries.innerText = 'tries: ' + triesCount
    const SIZE = 16
    this.gameBoardItems = null
    for (let i = 0; i < SIZE; i++) {
      const card = document.createElement('button')
      card.className = 'cards'
      card.dataset.index = i
      const backOfCardImg = document.createElement('img')
      backOfCardImg.src = '/cards/fisheye.png'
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
            this.gameComplited(resultCount)
            if (this.gameFinished) {
              console.log('Game over')
              this.addToLocalStrogate(triesCount)
              const top = this.getItemsFromLocalStorage()
              console.log(top)
              this.handleGameCompliete(top, this.highScoreE)
            } else {
              this.focusRandomCard()
            }
          }
          else {
            setTimeout(() => {
              this.flipBack(this.flippedCards)
              this.flippedCards = []
              this.lock = false
            }, 1000)
          }
        }
      })

      this.cards.push(card)
      this.gameBoard.append(card)
    }
    this.resultE.append(this.result, this.tries)
    this.AppContentE.append(this.gameBoard, this.resultE, this.highScoreE)
    this.keyBoardFocus()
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
  
  focusOnFirstCArd () {
    this.cards[0].focus()
  }

  keyBoardFocus () {
    this.gameBoard.addEventListener('keydown', (e) => {
      console.log(e)
      const arrow = e.key
      switch (arrow) {
        case 'ArrowUp':
          this.moveUpp()
          break
        case 'ArrowDown':
          this.moveDown()
          break
        case 'ArrowRight':
          this.moveRight()
          break
        case 'ArrowLeft':
          this.moveLeft()
          break
        default:
      }

    })
  }

  moveUpp () {
    const index = Number(document.activeElement.dataset.index)
    console.log(typeof(index))
    let  upIndex = null
    if (index === 0) {
      return
    } else {
      upIndex = index - 4
    }
    this.cards[upIndex].focus()
  }

  moveDown () {
    const index = document.activeElement.dataset.index
    console.log(index)
    const downIndex = Number(index) + 4
    if (downIndex > 15) {
      return
    } else {
      this.cards[downIndex].focus()
    }
  }

  moveRight () {
    const index = Number(document.activeElement.dataset.index)
    let rightIndex = null
    console.log(index)
    if ( index % 4 ===  3) {
      return
    } else {
      rightIndex = index + 1
    }
    if (this.cards[rightIndex].disabled) {
      rightIndex = rightIndex + 1
    }
    this.cards[rightIndex].focus()
  }

  moveLeft () {
    const index = Number(document.activeElement.dataset.index)
    console.log(index)
    let leftIndex = null
    if (index % 4 === 0) {
      return
    } else {
      leftIndex = index - 1
    }
     if (this.cards[leftIndex].disabled) {
      leftIndex = leftIndex - 1
    }
    this.cards[leftIndex].focus()
  }

  focusRandomCard () {
    const index = this.cards.length
    let randIndex = Math.floor(Math.random() * index)
    while (this.cards[randIndex].disabled === true) {
      randIndex = Math.floor(Math.random() * index)
      console.log('random:',randIndex)
    }
    this.cards[randIndex].focus()
  }

  gameComplited (resultCount) {
    if (resultCount === 8) {
      this.gameFinished = true
    }
  }

  addToLocalStrogate (tries) {
    let  items = JSON.parse(localStorage.getItem('highscore'))
    if (items === null) {
      items = []
    }

    items.push (tries)
    const topFive = items.sort((a,b) => a - b).slice(0, 5)
    localStorage.setItem('highscore', JSON.stringify(topFive))
  }

  getItemsFromLocalStorage () {
    const items = localStorage.getItem('highscore')
    if (items === null) {
      return []
    }
    return JSON.parse(items)
  }

  handleGameCompliete (tries, highscoreE) {
    highscoreE.hidden = false
    const highSCoreHeadLine = document.createElement('h2')
    highSCoreHeadLine.innerText = 'highsocre'
    const table = document.createElement('table')
    const tHeade = document.createElement('th')
    const tr1 = document.createElement('tr')
    const tData1 = document.createElement('td')
    tData1.innerText = '#'
    const tData2 = document.createElement('td')
    tData2.innerText = 'number of tries'
    const tr2 = document.createElement('tr')
    const tData3 = document.createElement('td')
    tData1.innerText = '#'
    const tData4 = document.createElement('td')
    tData2.innerText = tries
    tr1.append(tData1, tData2)
    tr2.append(tData3, tData4)
    table.append(tr1,tr2)
    const backToPlay = document.createElement('button')
    backToPlay.innerText = 'Play again'
    highscoreE.append(highSCoreHeadLine,table, backToPlay)
  }

}
