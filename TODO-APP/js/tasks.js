// Ключи для доступа к хранилищу (защита от опечаток)
let tasks = [];        //переменная для хранения задачи

export const initializeTasks = (initialTasks) => {     //инициализируем задачу
    tasks = [...initialTasks];
}

export const getTasks = () => tasks;         //функция, которая просто получает все задачи

export const addTask = (text, priority = "medium") => {      //функция, которая помогает создать новую задачу и задать ей определенные поля
    const task = {
        id: Date.now().toString(),
        text: text.trim(),
        completed: false,
        priority: priority,
        createdAt: new Date().toISOString(),
    };
    tasks.push(task);
    return task;
};

export const updatePriority = (id, newPriority) => {         //обновление приоритета задачи
    const task = tasks.find(t => t.id === id);
    if (task) task.priority = newPriority;
};

export const toggleTask = (id) => {                         //переключение статуса задачи
    const task = tasks.find((t) => t.id === id); 
    if (task) task.completed = !task.completed;
};

export const deleteTask = (id) => {                         //удаление задачи
    tasks = tasks.filter((t) => t.id !== id);
};

export const clearCompleted = () => {                       //удаление задач, которые выполнены
    tasks = tasks.filter((t) => !t.completed);
}

export const getFilteredTasks = (filter) => {               //фильтр
    if (filter === "active") return tasks.filter((t) => !t.completed);
    if (filter === "completed") return tasks.filter((t) => t.completed);
    return tasks;
}