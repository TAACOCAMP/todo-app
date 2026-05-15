const taskBox = document.querySelector(".todo__task-box input");
const todoForm = document.querySelector(".todo__task-box");
const todoViewBox = document.querySelector(".todo");
const todoNav = document.querySelector(".todo__links");
const todoNavItems = document.querySelectorAll(".todo__links--item");
const clearTodoBtn = document.querySelector("#clear-completed");
const editTodoForm = document.querySelector("#edit-form");

let savedTodo = localStorage.getItem("todos");
let todos = savedTodo ? JSON.parse(savedTodo) : [];

renderTodo();

todoViewBox.addEventListener("click", (e) => {
  // complete
  if (e.target.matches("input[type='checkbox']")) {
    const task = e.target.closest(".todo--task");

    if (!task) return;
    completeTask(Number(task.dataset.id));
  }

  // delete task
  if (e.target.matches("button.todo--task-delete")) {
    const task = e.target.closest(".todo--task");

    if (!task) return;
    removeTask(Number(task.dataset.id));
  }
});

todoViewBox.addEventListener("dblclick", (e) => {
  // updateTodo
  if (e.target.matches("p.todo--task-box")) {
    const task = e.target.closest(".todo--task");
    if (!task) return;
    if (e.target.classList.contains("completed")) {
      completeTask(Number(task.dataset.id));
    }

    e.target.innerHTML = createEditForm(e.target.textContent);

    document.querySelector("#edit-form").addEventListener("submit", (e) => {
      e.preventDefault();
      
      updateTodo(
        Number(task.dataset.id),
        document.querySelector("#edit-form input").value,
      );
    });
  }
});

todoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  addTodo(taskBox.value);
  taskBox.value = "";
});

todoNav.addEventListener("click", (e) => {
  // Remove Active class from all nav links
  todoNavItems.forEach((item) => {
    if (item.classList.contains("active")) item.classList.remove("active");
  });
  if (e.target.matches("#completed")) {
    e.target.classList.add("active");
    showCompletedTodo();
  } else if (e.target.matches("#active")) {
    e.target.classList.add("active");
    showActiveTodo();
  } else {
    document.querySelector("#all").classList.add("active");
    showAllTodo();
  }
});

clearTodoBtn.addEventListener("click", () => {
  let clear = confirm("Clear all completed tasks! This cannot be undone!");
  if (clear) {
    clearCompletedTodos();
  }
});

function addTodo(newTask) {
  const newTodo = {
    id: Date.now(),
    text: newTask,
    completed: false,
  };
  todos.unshift(newTodo);
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodo(todos);
}

function completeTask(taskId) {
  const updatedTodos = todos.map((t) => {
    if (taskId === t.id) return { ...t, completed: !t.completed };
    return t;
  });
  todos = updatedTodos;
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodo(todos);
}

function removeTask(taskId) {
  const filteredTodos = todos.filter((t) => t.id !== taskId);
  todos = filteredTodos;
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodo(todos);
}

function showActiveTodo() {
  const filteredTodos = todos.filter((t) => t.completed === false);
  renderTodo(filteredTodos);
}

function showCompletedTodo() {
  const filteredTodos = todos.filter((t) => t.completed === true);
  renderTodo(filteredTodos);
}

function showAllTodo() {
  renderTodo(todos);
}

function clearCompletedTodos() {
  const filteredTodos = todos.filter((t) => t.completed === false);
  todos = filteredTodos;
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodo(todos);
}

function updateTodo(taskId, newTask) {
    
    const updatedTodos = todos.map((t) => {
        if (taskId === t.id) return { ...t, text: newTask };
        return t;
    });
    todos = updatedTodos;
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodo(todos);
}

function renderTodo(todoItems = todos) {
  todoViewBox.innerHTML = "";
  todoItems.forEach((t) => {
    createTodo(t);
  });
  updateActiveCount();
}

function updateActiveCount() {
  document.querySelector(".todo__foot p").textContent = `
    Your remaining todos: ${countActiveTodos()}
    `;
}

function countActiveTodos() {
  return todos.reduce((count, task) => {
    if (!task.completed) {
      return count + 1;
    }
    return count;
  }, 0);
}

function createTodo(task) {
  if (task.text.trim() !== "") {
    const taskContainer = document.createElement("div");
    taskContainer.className = "todo--task";
    taskContainer.dataset.id = String(task.id);
    taskContainer.dataset.completed = task.completed; //string value not boolean
    taskContainer.innerHTML = `
            <label class="complete-todo">
                  <input type="checkbox" id=${String(task.id)} 
                  ${task.completed ? "checked" : ""} />
                  <span for="complete-01" class="complete-task"></span>
              </label>
              <button class="todo--task-delete">X</button>
        `;
    const todoTextBox = document.createElement("p");
    todoTextBox.className = task.completed
      ? "todo--task-box completed"
      : "todo--task-box";
    todoTextBox.textContent = task.text;
    taskContainer.insertBefore(
      todoTextBox,
      taskContainer.querySelector(".todo--task-delete"),
    );
    todoViewBox.appendChild(taskContainer);
  }
}

function createEditForm(taskValue) {
  return `<form id="edit-form">
        <input type="text" value="${taskValue}">
        <button type="submit">Update</button>
    </form>`;
}
