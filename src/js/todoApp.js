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

    this.TaskAreaE = document.createElement('div')
    this.TaskAreaE.className = 'task-area'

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
    this.tasks = null
    this.taskID = 1
    this.createTaskBtn = document.createElement('button')
    this.createTaskBtn.innerText = 'create Task'


    // register user
    this.submitBtn.addEventListener('click', () => {
      const name = this.userNameInput.value.trim()
      if (!name) {
        return
      }
      localStorage.setItem('user', name)
      this.userName = name
      console.log(this.userName)
      this.userNameInput.value = ''
      this.rednderappView()
    })

    // create taks
    this.createTaskBtn.addEventListener('click', () => {
        const taskname = prompt('provide taks name')

        // add local storage
        let t = JSON.parse(localStorage.getItem('tasks')) || []
        console.log(t)
        let taskId = null
        if (t.length === 0) {
          taskId = 1
        } else {
          taskId = Math.max(...t.map(a => a.id)) + 1
        }
        const newTask =  {
          taksOwner: this.userName,
          id: taskId,
          description: taskname,
          done: false
        }
        t.push(newTask)
        localStorage.setItem('tasks', JSON.stringify(t))
        this.renderTask()
          
    })
  }

  start () {
    this.userName = localStorage.getItem('user')
    if (this.userName === null) {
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
    this.appContentE.innerHTML = ''
    this.renderTask()
    this.appContentE.append(this.createTaskBtn, this.TaskAreaE)
  }

  renderTask () {
    this.TaskAreaE.innerHTML = ''
    const allTasks= JSON.parse(localStorage.getItem('tasks')) || []
    this.tasks = allTasks

    const userTasks = this.tasks.filter(a => a.taksOwner === this.userName)
    if (userTasks === 0) {
      const errorE = document.createElement('h4')
      errorE.innerText = 'there is no tasks'
      this.TaskAreaE.append(errorE)
      return
    }
    const taskUl = document.createElement('ul')
    taskUl.className = 'task-list'
    for (let i = 0; i < userTasks.length; i++) {
      const task = userTasks[i]
      const taksLi = document.createElement('li')
      taksLi.className = 'task-items'

      const taskDesc = document.createElement('span')
      taskDesc.className = 'task-desc'
      taskDesc.innerText = task.description
      const taksStatus = document.createElement('div')
      taksStatus.className = 'task-status'
      if (task.done) {
        taksStatus.classList.add('done')
      }

      const changeStatusBtn = document.createElement('button')
      changeStatusBtn.innerText = 'change status'
      const removeTaskBtn = document.createElement('button')
      removeTaskBtn.classList = 'remove'
      removeTaskBtn.innerText = 'delete task'
      changeStatusBtn.addEventListener('click', () => {
          const updated =   allTasks.map(t => 
            t.id === task.id ? {...t, done: !t.done}: t)
            localStorage.setItem('tasks', JSON.stringify(updated))
            this.renderTask()
        })
      removeTaskBtn.addEventListener('click', () => {
        const updated = userTasks.filter(a => a.id !== task.id)
        console.log(updated)
        localStorage.setItem('tasks', JSON.stringify(updated))
        this.renderTask()
      })
      taksLi.append(taskDesc, taksStatus, changeStatusBtn, removeTaskBtn)
      taskUl.append(taksLi)
    }
    this.TaskAreaE.append(taskUl)
}
}
