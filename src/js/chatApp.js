export class ChatApp {
    constructor () {
        this.title = 'Chat App'
        this.ChatAppContentE = document.createElement('div')
        this.ChatAppContentE.className = 'chat-content-area'
        this.UserInfoArea = document.createElement('div')
        this.UserInfoArea.className = 'user-info'
        this.UserForm = document.createElement('form')
        this.UserForm.className = 'user-form'
        this.userNameLabel = document.createElement('label')
        this.userNameLabel.innerText = 'Provide user name: '
        this.userName = document.createElement('input')
        this.submitUserName = document.createElement('button')
        this.submitUserName.innerText = 'submit'
        this.UserForm.append(this.userNameLabel, this.userName, this.submitUserName)
        this.UserInfoArea.appendChild(this.UserForm)
        this.chatHeader = document.createElement('div')
        this.messageArea = document.createElement('div')
        this.messageArea.className = 'message-area'
        this.inputArea = document.createElement('div')
        this.inputArea.className = 'input-area'
        this.inputField = document.createElement('textarea')
        this.submitBtn = document.createElement('button')
        this.inputArea.append(this.inputField, this.submitBtn)
        this.messages = []
    }


    start () {
        const userName = localStorage.getItem('userName')
        if (userName === null) {
            this.renderUSerInfo()
        } else {
            this.renderChat()
        }

    }

    renderUSerInfo () {
        this.ChatAppContentE.innerHTML = ''
        this.ChatAppContentE.append(this.UserInfoArea)
    }

    renderChat () {//
    }
}