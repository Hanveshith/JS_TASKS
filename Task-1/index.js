let tasks = [];

function prompt_task(){
    const task = prompt("Enter the task: ");
    return task;
}

function taskObj(max_id, task){
    return {ID: max_id, "Title": task, "Completed" : false};
}

function addTask(task){
    const max_id = (tasks.length === 0) ? 1 : tasks.at(-1)["ID"] + 1;
    const task_obj = taskObj(max_id, task);
    tasks.push(task_obj);
    alert("Task added")
    while(true){
        const yes = prompt("Want to add another task Enter YES, \nTo remove Enter REMOVE \nto search Enter SEARCH \nEnter COUNT to get completed\n Enter COMPLETE to mark complete");
        if(yes === "YES"){
            const max_id = tasks.at(-1)["ID"] + 1 ;
            const otherTask = prompt_task();
            tasks.push(taskObj(max_id, otherTask))
        }else if(yes === "REMOVE"){
            const ID = prompt("Enter the ID of the task to be removed: ")
            removeTask(ID)
        }else if(yes === "SEARCH"){ 
            const ID = prompt("Enter the ID of the task to be Searched: ")
            searchTask(ID)
        }else if(yes === "COUNT"){
            countCompletedTasks();
        }else if(yes === "COMPLETE"){
            const ID = prompt("Enter the ID to make the complete: ");
            completeTask(ID);
        }else{
            break
        }
    }
}

function removeTask(ID){
    ID = Number(ID);   
    const index = tasks.findIndex(task => task.ID === ID);

    if (index === -1) {
        alert("Task not found");
        return;
    }

    tasks.splice(index, 1);
    console.log(tasks);
}

function searchTask(ID){
    ID = Number(ID);
    const task = tasks.filter((t) => t.ID === ID);
    console.log(ID);
    console.log(tasks)
    console.log(task);
    alert(JSON.stringify(task));
}

function completeTask(ID) {
    ID = Number(ID);
    const task = tasks.find(t => t.ID === ID);

    if (!task) {
        alert("Task not found");
        return;
    }

    task.Completed = true;
    alert(`Task ${ID} marked as completed`);
}


function countCompletedTasks(){
    let count = 0;
    tasks.forEach((task) => {
        if (task.Completed === true) {
            count++;
        }
    })
    alert(`Completed Tasks: ${count}`);
}

addTask(prompt_task());
console.log(tasks);