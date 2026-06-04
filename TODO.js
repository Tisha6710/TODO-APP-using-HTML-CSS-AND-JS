let todoList = [];

function addTodo() {
    let input = document.getElementById("todo-input");
    let date = document.getElementById("todo-date");

    if (input.value === "" || date.value === "") {
        alert("Please fill both fields");
        return;
    }

    todoList.push({
        item: input.value,
        dueDate: date.value
    });

    input.value = "";
    date.value = "";

    displayItems();
}

function deleteTodo(index) {
    todoList.splice(index, 1);
    displayItems();
}

function displayItems() {
    let container = document.getElementById("todo-container");

    let html = "";

    for (let i = 0; i < todoList.length; i++) {
        html += `
            <span>${todoList[i].item}</span>
            <span>${todoList[i].dueDate}</span>
            <button class="btn-delete" onclick="deleteTodo(${i})">Delete</button>
        `;
    }

    container.innerHTML = html;
}