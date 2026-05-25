const getTasks = (req, res) => {
    res.status(200).json({ message: 'Get All Tasks' });
};

const setTask = (req, res) => {
    if(!req.body || !req.body.text) {
        res.status(400).json({ message: 'Please enter a task.' });
};

    res.status(200).json({ message: 'Create Task' });
};
const updateTask = (req, res) => {
    res.status(200).json({ message: `Update Task with ID ${req.params.id}` });
};

const deleteTask = (req, res) => {
    res.status(200).json({ message: `Delete Task with ID ${req.params.id}` });
};

module.exports = {
    getTasks,
    setTask,
    updateTask,
    deleteTask
};  