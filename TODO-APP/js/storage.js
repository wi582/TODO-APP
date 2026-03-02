// Ключи для доступа к хранилищу (защита от опечаток)
export const STORAGE_KEY = "todo_tasks";         //задали ключи
export const FILTER_KEY = "todo_filter";

export const loadTasks = () => {                 //подгрузка задач, которые уже есть в внутреннем хранилище
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
};

export const saveTasks = (tasks) => {           //сохранение данных в хранилище
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};

export const loadFilter = () => sessionStorage.getItem(FILTER_KEY) || "all";        //загружаем текущий фильтр
export const saveFilter = (filter) =>                                               //сохраняем выбранный фильтр
    sessionStorage.setItem(FILTER_KEY, filter);