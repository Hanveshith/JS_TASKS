const fs = require("fs");


fs.readFile('tasks.json', 'utf-8', (err, data) => {
    if (err) {
        console.log("Error reading file: ", err);
        return;
    }
    try {
        const parsedData = JSON.parse(data);
        console.log('File Content: ', parsedData);
    } catch (parseErr) {
        console.log("Error parsing JSON: ", parseErr);
    }
});


function addTask(task) {
    let tasks = [];
    try {
        const data = fs.readFileSync('tasks.json', 'utf-8');
        tasks = JSON.parse(data);
    } catch (err) {
        console.log("No existing tasks, starting fresh.");
    }

    tasks.push(task);

    // fs.writeFileSync('tasks.json', JSON.stringify(tasks));
    fs.writeFileSync('tasks.json', JSON.stringify(tasks, null, 2));
    console.log("Task added:", task);
}

// Example usage
const newTask = {
  id: 102,
  title: "Read JavaScript Book",
  completed: false
};

addTask(newTask);