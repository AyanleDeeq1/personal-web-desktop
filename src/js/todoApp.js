/**
 * A single task stored in localStorage.
 * @typedef {object} TodoTask
 * @property {string} taksOwner - Username that owns the task.
 * @property {number} id - Unique task id.
 * @property {string} description - Task text.
 * @property {boolean} done - Completion state.
 */
/** @typedef {TodoTask[]} TodoTaskList */

/**
 * Simple Todo app with:
 * - user registration (stores username in localStorage under "user")
 * - per-user tasks stored in localStorage under "tasks"
 */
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
    this.label = document.createElement('label')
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
      if (!taskname || !taskname.trim()) return
      // add local storage
      const t = JSON.parse(localStorage.getItem('tasks')) || []
      let taskId = null
      if (t.length === 0) {
        taskId = 1
      } else {
        taskId = Math.max(...t.map(a => a.id)) + 1
      }
      const newTask = {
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

  /**
   * Entry point. Loads current user from localStorage and renders the correct view.
   * - If no user is stored: shows user registration view
   * - If user exists: shows the app/task view.
   * @returns {void}
   */
  start () {
    this.userName = localStorage.getItem('user')
    if (this.userName === null) {
      this.rederUserView()
    } else {
      this.rednderappView()
    }
  }

  /**
   * Renders the user registration view (header + username input + submit).
   * @returns {void}
   */
  rederUserView () {
    this.appContentE.innerHTML = ''
    this.appContentE.append(this.todoHeader, this.todoBody)
  }

  /**
   * Renders the main app view for a logged-in user:
   * - Shows "create task" button
   * - Shows the task list area
   * @returns {void}
   */
  rednderappView () {
    this.appContentE.innerHTML = ''
    this.renderTask()
    this.appContentE.append(this.createTaskBtn, this.TaskAreaE)
  }

  /**
   * Reads tasks from localStorage, filters tasks for the current user,
   * and renders them into the task area.
   *
   * Side effects:
   * - Updates DOM inside {@link TodoApp#TaskAreaE}
   * - Reads/writes localStorage ("tasks")
   * @returns {void}
   */
  renderTask () {
    this.TaskAreaE.innerHTML = ''
    const allTasks = JSON.parse(localStorage.getItem('tasks')) || []
    this.tasks = allTasks

    // tasks that belong to the current user
    const userTasks = this.tasks.filter(a => a.taksOwner === this.userName)
    if (userTasks.length === 0) {
      const errorE = document.createElement('h4')
      errorE.innerText = 'there is no tasks'
      this.TaskAreaE.append(errorE)
      return
    }

    // create dom elements, list, buttons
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

      // change the task status
      changeStatusBtn.addEventListener('click', () => {
        const updated = allTasks.map(t =>
          t.id === task.id ? { ...t, done: !t.done } : t)
        localStorage.setItem('tasks', JSON.stringify(updated))
        this.renderTask()
      })

      // remove task
      removeTaskBtn.addEventListener('click', () => {
        const updated = allTasks.filter(a => a.id !== task.id)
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
