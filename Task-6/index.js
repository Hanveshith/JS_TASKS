const express = require('express');

const app = express();
app.use(express.json())

const taskController = require('./controllers/taskController');
const middleware = require('./middleware');

app.get('/tasks', middleware.logger, taskController.getTasks);
app.post('/tasks', middleware.validateTitle, middleware.logger, taskController.postTask);
app.put('/tasks/:id', middleware.logger, taskController.putTask);
app.delete('/tasks/:id', middleware.logger, taskController.deleteTask);



app.listen(3000, () => {
    console.log("The server is live at http://localhost:3000");
})