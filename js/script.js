document.addEventListener("DOMContentLoaded", function () {
  // --- SELEKTOR DOM ---
  const todoForm = document.querySelector(".todo-form");
  const todoInput = document.querySelector("#todo-input");
  const todoDate = document.querySelector("#todo-date");
  const todoList = document.querySelector(".todo-list");
  const filterButtons = document.querySelector(".todo-actions");

  let todos = JSON.parse(localStorage.getItem("todos")) || [];
  let currentFilter = "all";

  function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
  }

  function renderTodos() {
    todoList.innerHTML = "";

    const filteredTodos = todos.filter((todo) => {
      if (currentFilter === "completed") {
        return todo.completed;
      }
      if (currentFilter === "active") {
        return !todo.completed;
      }
      return true;
    });

    if (filteredTodos.length === 0) {
      todoList.innerHTML = `<li class="todo-item-empty">No Tasks.</li>`;
      return;
    }

    filteredTodos.forEach((todo) => {
      const todoItem = document.createElement("li");
      todoItem.classList.add("todo-item");
      todoItem.dataset.id = todo.id;

      if (todo.completed) {
        todoItem.classList.add("completed");
      }

      const textContainer = document.createElement("div");
      textContainer.classList.add("todo-text-container");
      textContainer.textContent = todo.text;

      if (todo.date) {
        const dateSpan = document.createElement("span");
        dateSpan.classList.add("todo-date");
        dateSpan.textContent = `(Due: ${todo.date})`;
        textContainer.appendChild(dateSpan);
      }

      const deleteButton = document.createElement("button");
      deleteButton.textContent = "Delete";
      deleteButton.classList.add("delete-btn");

      todoItem.appendChild(textContainer);
      todoItem.appendChild(deleteButton);

      todoList.appendChild(todoItem);
    });
  }

  function addTodo(text, date) {
    if (text.trim() === "") {
      alert("Tasks cannot be empty.");
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: text,
      date: date,
      completed: false,
    };

    todos.push(newTodo);
    saveTodos();
    renderTodos();
  }

  function toggleTodo(id) {
    const todo = todos.find((t) => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
      saveTodos();
      renderTodos();
    }
  }
  function deleteTodo(id) {
    todos = todos.filter((t) => t.id !== id);
    saveTodos();
    renderTodos();
  }

  todoForm.addEventListener("submit", function (event) {
    event.preventDefault();
    addTodo(todoInput.value, todoDate.value);
    todoInput.value = "";
    todoDate.value = "";
    todoInput.focus();
  });

  todoList.addEventListener("click", function (event) {
    const clickedElement = event.target;
    const parentItem = clickedElement.closest(".todo-item");
    if (!parentItem) return;

    const todoId = Number(parentItem.dataset.id);

    if (clickedElement.classList.contains("delete-btn")) {
      deleteTodo(todoId);
    } else {
      toggleTodo(todoId);
    }
  });

  filterButtons.addEventListener("click", function (event) {
    const clickedButton = event.target;
    if (clickedButton.tagName === "BUTTON") {
      document
        .querySelectorAll(".todo-actions button")
        .forEach((btn) => btn.classList.remove("active"));
      clickedButton.classList.add("active");

      if (clickedButton.id === "filter-completed") {
        currentFilter = "completed";
      } else if (clickedButton.id === "filter-active") {
        currentFilter = "active";
      } else {
        currentFilter = "all";
      }

      renderTodos();
    }
  });

  renderTodos();
});
