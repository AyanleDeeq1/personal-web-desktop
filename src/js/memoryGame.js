/**
 * @typedef {object} CardValue
 * @property {string} key - Identifier used for matching.
 * @property {string} img - Path to the card image.
 */

/** @typedef {number[]} HighScoreList */

/**
 * Memmory card-matching game (4x4).
 * creates board of 16 cards(8 pairs). The player flips two cards at a time.
 * if any match, the cards are disapled, if not, they floped back after delay.
 * tracks number of tries and stor top 5 scores (lowest treis) i local storage
 */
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
      { key: 'trumpet', img: '/cards/trumpet.png' },
      { key: 'trumpet', img: '/cards/trumpet.png' },
      { key: 'bicycle', img: '/cards/bicycle.png' },
      { key: 'bicycle', img: '/cards/bicycle.png' },
      { key: 'cap', img: '/cards/cap.png' },
      { key: 'cap', img: '/cards/cap.png' },
      { key: 'couple', img: '/cards/couple.png' },
      { key: 'couple', img: '/cards/couple.png' },
      { key: 'microphone', img: '/cards/microphone.png' },
      { key: 'microphone', img: '/cards/microphone.png' },
      { key: 'ping-pong', img: '/cards/ping-pong.png' },
      { key: 'ping-pong', img: '/cards/ping-pong.png' },
      { key: 'ribbon', img: '/cards/ribbon.png' },
      { key: 'ribbon', img: '/cards/ribbon.png' },
      { key: 'sos', img: '/cards/sos.png' },
      { key: 'sos', img: '/cards/sos.png' }
    ]
    this.flippedCards = []
    this.lock = false
  }

  /**
   * initailize and render the game board and UI.
   * creates 16 card buttons.
   * adds clickhandlers to perform matching logic.
   * adds keyboard navigation (arrow keys).
   * shuffle and assigns card values.
   * @returns {void}
   */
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
      card.dataset.index = i

      const backOfCardImg = document.createElement('img')
      backOfCardImg.src = '/cards/fisheye.png'
      backOfCardImg.className = 'card-backside-img'

      const frontCardImage = document.createElement('img')
      frontCardImage.className = 'card-front-img'

      card.append(backOfCardImg, frontCardImage)

      // listen to card click
      card.addEventListener('click', () => {
        console.log(this.flippedCards.length)
        console.log(this.lock)
        if (this.lock) return
        if (card.disabled) return
        if (this.flippedCards[0] === card) return
        if (card.classList.contains('flipped')) return

        this.flipCard(card)
        this.flippedCards.push(card)
        if (this.flippedCards.length === 2) {
          triesCount += 1
          this.tries.innerText = 'tries: ' + triesCount
          this.lock = true
          const matchs = this.compare(this.flippedCards)
          if (matchs) {
            this.deactivateCArd(this.flippedCards)
            this.flippedCards = []
            this.lock = false
            this.focusRandomCard()
            resultCount += 1
            this.result.innerText = 'Result: ' + resultCount
            this.gameComplited(resultCount)
            if (this.gameFinished) {
              console.log('Game over')
              this.addToLocalStrogate(triesCount)
              const top = this.getItemsFromLocalStorage()
              console.log(top)
              this.handleGameCompliete(top, this.highScoreE)
            }
          } else {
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

  /**
   * Shuffles {@link MemoryGame#cardValues} using Fisher–Yates.
   * Does NOT mutate the original array.
   * @returns {CardValue[]} A new shuffled array of card values.
   */
  prepareCardValues () {
    let arrayIndex = this.cardValues.length

    const shuffledArray = Array.from(this.cardValues)
    while (arrayIndex !== 0) {
      const randIndex = Math.floor(Math.random() * arrayIndex)
      arrayIndex--
      [shuffledArray[arrayIndex], shuffledArray[randIndex]] = [shuffledArray[randIndex], shuffledArray[arrayIndex]]
    }
    return shuffledArray
  }

  /**
   * Assigns key/image data to each card element.
   * Stores values on `dataset` and updates the front image `src`/`alt`.
   * @param {CardValue[]} shuffledArray - Shuffled values to assign.
   * @returns {void}
   */
  assignValuesToCard (shuffledArray) {
    for (let i = 0; i < this.cards.length; i++) {
      const card = this.cards[i]
      card.dataset.key = shuffledArray[i].key
      card.dataset.img = shuffledArray[i].img

      const frontImg = card.querySelector('.card-front-img')
      frontImg.src = shuffledArray[i].img
      frontImg.alt = shuffledArray[i].key
    }
  }

  /**
   * Visually flips a card by adding the CSS class.
   * @param {HTMLButtonElement} card the card to be flipped.
   * @returns {void}
   */
  flipCard (card) {
    card.classList.add('flipped')
  }

  lockBoord () {
    this.lock = true
  }

  /**
   * @param {[HTMLButtonElement, HTMLButtonElement]} flipCard flipedded cards.
   * @returns {boolean} retrun true if they match otherwise rutern false
   */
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
    flipCards.forEach(card => card.classList.remove('flipped'))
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
      e.stopPropagation()
      if (e.repeat) return
      const arrow = e.key
      switch (arrow) {
        case 'ArrowUp':
          e.preventDefault()
          this.moveUpp()
          break
        case 'ArrowDown':
          e.preventDefault()
          this.moveDown()
          break
        case 'ArrowRight':
          e.preventDefault()
          this.moveRight()
          break
        case 'ArrowLeft':
          e.preventDefault()
          this.moveLeft()
          break
        default:
      }
    })
  }

  /**
   * Moves keyboard focus across the 4x4 grid.
   * - Skips disabled cards
   * - Prevents row-wrapping when moving left/right
   * - Falls back to focusing the next enabled card if movement fails
   * @param {number} delta - Index delta (-4 up, +4 down, -1 left, +1 right).
   * @returns {void}
   */
  move (delta) {
    const cols = 4
    const n = this.cards.length

    const index = Number(document.activeElement?.dataset?.index)
    if (!Number.isFinite(index)) return

    const startRow = Math.floor(index / cols)
    let i = index + delta

    // 1) try to move in the intended direction
    while (i >= 0 && i < n) {
      // prevent wrapping for left/right
      if ((delta === 1 || delta === -1) && Math.floor(i / cols) !== startRow) break

      if (!this.cards[i].disabled) {
        this.cards[i].focus()
        return
      }
      i += delta
    }

    // 2) fallback: focus the next enabled card anywhere (prevents "stuck")
    for (let step = 1; step <= n; step++) {
      const j = (index + step) % n
      if (!this.cards[j].disabled) {
        this.cards[j].focus()
        return
      }
    }
  }

  moveUpp () {
    this.move(-4)
  }

  moveDown () {
    this.move(4)
  }

  moveRight () {
    this.move(1)
  }

  moveLeft () {
    this.move(-1)
  }

  focusRandomCard () {
    const enabled = this.cards.filter(c => !c.disabled)
    if (enabled.length === 0) return
    enabled[Math.floor(Math.random() * enabled.length)].focus()
  }

  /**
   * Marks the game as finished when all 8 matches are found.
   * @param {number} resultCount - Number of matched pairs so far.
   * @returns {void}
   */
  gameComplited (resultCount) {
    if (resultCount === 8) {
      this.gameFinished = true
    }
  }

  /**
   * Adds the current tries count to localStorage and keeps top 5 best scores.
   *  Storage key: `"highscore"`.
   *  @param {number} tries - Number of tries in the finished game.
   *  @returns {void}
   */
  addToLocalStrogate (tries) {
    let items = JSON.parse(localStorage.getItem('highscore'))
    if (items === null) {
      items = []
    }

    items.push(tries)
    const topFive = items.sort((a, b) => a - b).slice(0, 5)
    localStorage.setItem('highscore', JSON.stringify(topFive))
  }

  /**
   * Loads highscore list from localStorage.
   * @returns {HighScoreList} Highscore list (empty array if not set).
   */
  getItemsFromLocalStorage () {
    const items = localStorage.getItem('highscore')
    if (items === null) {
      return []
    }
    return JSON.parse(items)
  }

  /**
   * Renders the highscore table and adds a "Play again" button.
   * Side effects:
   * - Mutates `highscoreE` DOM
   * - Resets the game state when "Play again" is clicked
   * @param {HighScoreList | Record<string, number>} tries - Values to render.
   * @param {HTMLElement} highscoreE - Container to render into.
   * @returns {void}
   */
  handleGameCompliete (tries, highscoreE) {
    highscoreE.hidden = false
    highscoreE.innerHTML = '' // important: clear old content

    const headline = document.createElement('h2')
    headline.innerText = 'Highscore'

    const table = document.createElement('table')

    // header row
    const headerTr = document.createElement('tr')
    const th1 = document.createElement('td')
    th1.innerText = '#'
    const th2 = document.createElement('td')
    th2.innerText = 'Number of tries'
    headerTr.append(th1, th2)
    table.append(headerTr)

    // rows
    const entries = Array.isArray(tries) ? tries.entries() : Object.entries(tries)

    let rank = 1
    for (const entry of entries) {
      const value = entry[1]

      const tr = document.createElement('tr')
      const tdRank = document.createElement('td')
      tdRank.innerText = rank++
      const tdTries = document.createElement('td')
      tdTries.innerText = value
      tr.append(tdRank, tdTries)
      table.append(tr)
    }

    const backToPlay = document.createElement('button')
    backToPlay.innerText = 'Play again'

    highscoreE.append(headline, table, backToPlay)

    backToPlay.addEventListener('click', () => {
      this.AppContentE.innerHTML = ''
      this.cards = []
      this.flippedCards = []
      this.gameFinished = false
      this.lock = false
      this.highScoreE.innerHTML = ''
      this.highScoreE.hidden = true
      this.resultE.innerHTML = ''
      this.startGame()
      this.focusOnFirstCArd()
    })
  }
}
