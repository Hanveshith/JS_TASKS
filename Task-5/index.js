const express = require('express');

const app = express();
app.use(express.json())

const taskController = require('./controllers/taskController');

app.get('/tasks', taskController.getTasks);
app.post('/tasks', taskController.postTask);
app.put('/tasks/:id', taskController.putTask);
app.delete('/tasks/:id', taskController.deleteTask);



app.listen(3000, () => {
    console.log("The server is live at http://localhost:3000");
})