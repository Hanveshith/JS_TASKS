const taskmodel = require('../models/tasks');

function getTasks(req, res) {
    const tasks = taskmodel.getAllTasks();
    res.json(tasks);
}

function postTask(req, res) {
    const { title } = req.body;
    if (!title) {
        return res.status(400).json({ message: 'Title is required' });
    }
    const newTask = taskmodel.createTask(title);
    res.status(201).json(newTask);
}

function putTask(req, res) {
    const { id } = req.params;
    const updatedTask = taskmodel.updateTask(id);
    console.log(updatedTask);
    if (!updatedTask) {
        return res.status(404).json({ message: 'Task not found' });
    }
    res.status(200).json(updatedTask);
}

function deleteTask(req, res) {
    const { id } = req.params;
    const deletedTask = taskmodel.deleteTask(id);
    if (!deletedTask) {
        return res.status(404).json({ message: 'Task not found' });
    }
    res.status(204).json(deletedTask);
}

module.exports = {
    getTasks,
    postTask,
    putTask,
    deleteTask
}
