export class TodoApp {
    constructor () {
        this.title = 'Todo App'
        this.appContentE = document.createElement('div')
        this.appContentE.className = 'todo-app-container'

        this.todoHeader = document.createElement('div')
        this.todoHeader.className = 'todo-header'
        this.welcomeMessage = document.createElement('h4')
        this.welcomeMessage.innerText = 'Welcome you todo app'
        this.todoHeader.appendChild(this.welcomeMessage)

        // user input
        this.todoBody = document.createElement('div')
        this.todoBody.className = 'todo-body'
        this.label = document.createElement('lable')
        this.label.innerText = 'provide you name: '
        this.userNameInput = document.createElement('input')
        this.submitBtn = document.createElement('button')
        this.submitBtn.innerText = 'submit'
        this.todoBody.append(this.label, this.userNameInput, this.submitBtn)
        this.userName = null

        this.submitBtn.addEventListener('click', () => {
            const name = this.userNameInput.value.trim()
            if (!name) {
                return
            }
            this.userName = name
            console.log(this.userName)
            this.userNameInput.innerText = ''
            this.rednderappView()
        })
    }

    start () {
        const user = localStorage.getItem('user')
        if (user === null) {
            this.rederUserView()
        } else {
            this.rednderappView()
        }
        
    }

    rederUserView () {
        this.appContentE.innerHTML = ''
        this.appContentE.append(this.todoHeader, this.todoBody)
    }

    rednderappView () {

    }
}