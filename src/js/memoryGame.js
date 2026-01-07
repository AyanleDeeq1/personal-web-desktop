export class MemoryGame {
    constructor () {
    this.title = 'Memery Game'
    this.AppContentE = document.createElement('div')
    this.AppContentE.className = 'app-content'
    this.cards = []
    this.cardValues = [1, 1, 2, 2, 3, 3, 4, 4, 5, 5 ,6, 6, 7, 7, 8, 8]
    this.flippedCards = []
    this.lock = false
    }

    startGame () {
        this.gameBoard = document.createElement('div')
        this.gameBoard.className = 'game-board'
        const SIZE = 16
        this.gameBoardItems = null
        let card = null
        for (let i = 0; i < SIZE; i++) {
             const card = document.createElement('button')
             card.className = 'game-board-items'
             card.textContent = '?'
             card.addEventListener('click', () => {
                console.log(this.flippedCards.length)
                console.log(this.lock)
                if (this.flippedCards.length === 2) {
                    this.lock = true
                    this.compare(this.flippedCards)
                    this.flippedCards = []
                    this.lock = false
                }
                if (this.lock) {
                    return
                }
                this.flipCard(card)
                this.flippedCards.push(card)
             }) 
             this.cards.push(card)
             this.gameBoard.append(card)
            
        }
        this.AppContentE.append(this.gameBoard)
        const shuffled = this.prepareCardValues()
        this.assignValuesToCard(shuffled)
        console.log(this.flippedCards.length)
        console.log(this.lock)

    }

    prepareCardValues () {
        let arrayIndex = this.cardValues.length
        let shuffledArray = Array.from(this.cardValues)
        while (arrayIndex !== 0) {
            const randIndex = Math.floor(Math.random() * arrayIndex)
            arrayIndex--
            [shuffledArray[arrayIndex], shuffledArray[randIndex]] = [shuffledArray[randIndex], shuffledArray[arrayIndex]]
        }
        return shuffledArray
    }

    assignValuesToCard (shuffledArray) {
        for (let i = 0; i < this.cards.length; i++) {
            this.cards[i].dataset.value = shuffledArray[i]
        }
    }

    flipCard(card) {
        card.textContent = card.dataset.value
    }

    lockBoord () {
        this.lock = true
    }

    compare (flipCard) {
        const valueOfCard1 = flipCard[0].dataset.value
        const valueOfCard2= flipCard[1].dataset.value
        console.log(valueOfCard1)
        console.log(valueOfCard2)

        if (valueOfCard1 === valueOfCard2) {
            console.log('matched')
            return true
        }
        console.log('not match')
        return false

    }
}