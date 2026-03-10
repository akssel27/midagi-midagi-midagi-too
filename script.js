const kast = document.querySelector("#kast");
const lisaNupp = document.querySelector("#lisa");
const todoList = document.querySelector("#todo-list");

async function fetchTodos() {
  const response = await fetch('https://tinkr.tech/sdb/my_database');
  const todos = await response.json();
  todos.forEach(todo => {
    const listItem = document.createElement("li");
    listItem.textContent = todo.text;
    todoList.appendChild(listItem);
  });
}


lisaNupp.addEventListener("click", function() {
  const uusTodo = kast.value.trim();
  if (uusTodo !== "") {
    const listItem = document.createElement("li");
    listItem.textContent = uusTodo;
    todoList.appendChild(listItem);
    kast.value = "";
    const listItemDeleteButton = document.createElement("button");
    listItemDeleteButton.textContent = "Kustuta";
    listItemDeleteButton.addEventListener("click", function() {
      todoList.removeChild(listItem);
    });
    listItem.appendChild(listItemDeleteButton);
  }
});

async function addTodo(text) {
  await fetch('https://tinkr.tech/sdb/my_database', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ text })
  });
}


fetchTodos();