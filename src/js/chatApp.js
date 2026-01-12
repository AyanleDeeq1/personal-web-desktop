export class ChatApp {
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
        // message area where messages displayed
        this.messageArea = document.createElement('div')
        this.messageArea.className = 'message-area'

        // user write message here
        this.inputArea = document.createElement('div')
        this.inputArea.className = 'input-area'
        this.inputField = document.createElement('textarea')
        this.submitBtn = document.createElement('button')
        
        this.inputArea.append(this.inputField, this.submitBtn)
        this.messages = []
        this.userName = null


        this.UserForm.addEventListener('submit', (e) => {
            e.preventDefault()
            const n = this.userNameInput.value.trim()
            localStorage.setItem('userName', n)
            this.userName = n
            console.log(e)
            console.log('cliked')
            this.renderChat()
        })
    }


    start () {
        const userName = localStorage.getItem('userName')
        if (userName === null) {
            this.renderUSerInfo()
        } else {
            this.userName = userName
            this.renderChat()
        }

    }

    renderUSerInfo () {
        this.ChatAppContentE.innerHTML = ''
        this.ChatAppContentE.append(this.UserInfoArea)
    }

    renderChat () {
        this.ChatAppContentE.innerHTML = ''
        this.chatHeader.innerHTML = ''
        this.chatHeader.appendChild(this.statusE)
        this.ChatAppContentE.append(this.chatHeader,this.messageArea, this.inputArea)
    }
}