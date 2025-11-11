const tbody = document.querySelector("tbody");
const addForm = document.getElementById("add-form");
const inputTask = document.getElementById("input-task")

const baseURL = "http://localhost:3333";
const fetchTask = async () => {
    const res = await fetch(baseURL + "/tasks", { method: "get" });
    const tasks = await res.json();
    return tasks;
}

const addTask = async (event) => {
    event.preventDefault();

    const task = { title: inputTask.value };

    await fetch(baseURL + "/tasks", {
        method: "post",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(task),
    });
    loadTasks();
}

const deleteTask = async (id) => {
    if (confirm(`Tem certeza que deseja excluir a task ${id}?`) == true) {
        await fetch(`${baseURL}/tasks/${id}`, { method: "delete" })
        alert(`Task ${id} deletada!`);
    }
    loadTasks();
}

const updateTask = async ({ id, title, status }) => {
    await fetch(`${baseURL}/tasks/${id}`, {
        method: "put",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title, status: status }),
    })
    loadTasks();
}

const formatDate = (dateUTC) => {
    const options = { dateStyle: "long", timeStyle: "short" }
    const data = new Date(dateUTC).toLocaleString("pr-br", options);
    return data;
}

const createElement = (tag, innerText = "", innerHTML = "") => {
    const element = document.createElement(tag);
    if (innerText) {
        element.innerText = innerText;
    }

    if (innerHTML) {
        element.innerHTML = innerHTML;
    }
    return element;
}

const createSelect = (value) => {
    const options = `<option value="pendente">Pendente</option>
                            <option value="em andamento">Em andamento</option>
                            <option value="concluida">Concluida</option>`
    const select = createElement("select", '', options);
    select.value = value;
    return select
}

const createRow = (task) => {
    const { id, title, create_at, status } = task;
    const tr = createElement("tr");
    const tdTitle = createElement("td", title);
    const tdCreateAt = createElement("td", formatDate(create_at));
    const tdStatus = createElement("td");
    const tdActions = createElement("td");

    const select = createSelect(status);

    if (status == "pendente") {
        select.style.backgroundColor = "#868686ff";
    } else if (status == "em andamento") {
        select.style.backgroundColor = "#2783DE";
    } else if (status == "concluida") {
        select.style.backgroundColor = "#46A171";
    }

    select.addEventListener("change", ({ target }) => {
        updateTask({ ...task, status: target.value });
    })

    tdStatus.appendChild(select);

    const editButton = createElement("button", "", '<span class="material-symbols-outlined">edit</span>');
    const deleteButton = createElement("button", "", '<span class="material-symbols-outlined">delete</span>');

    editButton.classList.add("btn-action");
    deleteButton.classList.add("btn-action");

    const editForm = createElement("form");
    const editInput = createElement("input");

    editForm.appendChild(editInput);

    editForm.addEventListener("submit", (event) => {
        event.preventDefault();
        updateTask({ ...task, title: editInput.value })
    })

    editButton.addEventListener("click", () => {
        tdTitle.innerText = "";
        editInput.value = title;
        tdTitle.appendChild(editForm);
        editInput.focus();
    })
    deleteButton.addEventListener("click", () => {
        deleteTask(id)
    });

    tdActions.appendChild(editButton);
    tdActions.appendChild(deleteButton);

    tr.appendChild(tdTitle);
    tr.appendChild(tdCreateAt);
    tr.appendChild(tdStatus);
    tr.appendChild(tdActions);

    return tr;
}

const loadTasks = async () => {
    const tasks = await fetchTask();

    tbody.innerHTML = "";
    tasks.forEach(task => {
        const tr = createRow(task);
        tbody.appendChild(tr);
    });

    inputTask.value = "";
}

addForm.addEventListener("submit", addTask)

loadTasks();