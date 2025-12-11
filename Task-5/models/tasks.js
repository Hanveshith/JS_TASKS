let tasks = [];
let StartID = 1;

function getAllTasks(){
    return tasks;
}

function createTask(title){
    const task = {ID: StartID + 1, title: title, completed: false};
    tasks.push(task);
    return task;
}

function updateTask(ID){
    const task = tasks.filter((t) => t.ID === Number(ID));
    // console.log(task);
    if(task){
        task[0].completed = true;
        return task;
    }
    return false;
}

function deleteTask(ID){
    const index = tasks.findIndex((t) => t.ID === Number(ID));
    if(index !== -1){
        tasks.splice(index, 1);
        return true;
    }
    return false;
}

module.exports = {
    getAllTasks,
    createTask,
    updateTask,
    deleteTask
}