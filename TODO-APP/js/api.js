const API_URL = "https://jsonplaceholder.typicode.com/todos";

export async function fetchSampleTasks() {                   //сделали функцию асинхронной (оптимизация программы)
    const res = await fetch(`${API_URL}?_limit=10`);
    if (!res.ok) throw new Error("Ошибка сервера");
    return await res.json();
}

export async function createTaskOnServer(text) {             //функция для создания новой задачи
    const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify({ title: text, completed: false, userID: 1}),
    });
    return await res.json();
}

export async function updateTaskOnServer(id, completed) {    //функция на изменение задачи (частичное)
    await fetch(`${API_URL}/${id}`,  {
        method: "PATCH",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify({ completed }),
    })
}

export async function deleteTaskOnServer(id) {              //использует все предыдущие принципы и удаляет задачу по ее id
    await fetch(`${API_URL}/${id}`, { method: "DELETE"});
}
