const initialTasks = [
    { id: 1, title: "delectus aut autem", completed: false },
    { id: 2, title: "quis ut nam facilis et officia qui", completed: false },
    { id: 3, title: "fugiat veniam minus", completed: false },
    { id: 4, title: "et porro tempora", completed: true },
    { id: 5, title: "laboriosam mollitia et enim quasi adipisci quia provident illum", completed: false },
    { id: 6, title: "qui ullam ratione quibusdam voluptatem quia omnis", completed: false },
    { id: 7, title: "illo expedita consequatur quia in", completed: false },
    { id: 8, title: "quo adipisci enim quam ut ab", completed: true },
    { id: 9, title: "molestiae perspiciatis ipsa", completed: false },
    { id: 10, title: "illo est ratione doloremque quia maiores aut", completed: true },
    { id: 11, title: "vero rerum temporibus dolor", completed: true }
];

let tasks = [...initialTasks];
let nextId = 12;
const tbody = document.querySelector("#todoTable tbody");

function render() {
    tbody.innerHTML = "";

    tasks.forEach(task => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${task.id}</td>
            <td class="${task.completed ? 'completed' : ''}">${task.title}</td>
            <td class="checkbox" onclick="toggleTask(${task.id})">
                ${task.completed ? '✓' : '✗'}
            </td>
            <td><button class="delete-btn" onclick="deleteTask(${task.id})">Удалить</button></td>
        `;

        tbody.appendChild(tr);
    });
}

function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    render();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    render();
}

function addTask() {
    const input = document.getElementById("newTask");
    const title = input.value.trim();
    if (!title) return;

    tasks.push({ id: nextId++, title, completed: false });
    input.value = "";
    render();
}

render();