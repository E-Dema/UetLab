const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
	res.status(200).json({ message: 'Get All Tasks' });
});

    router.post("/", (req, res) => {
        res.status(200).json({ message: "Create a Task" });
    });

    router.put("/:id", (req, res) => {
        res.status(200).json({ message: `Update Task with ID ${req.params.id}` });
    });

    router.delete("/:id", (req, res) => {
        res.status(200).json({ message: `Delete Task with ID ${req.params.id}` });
    });

module.exports = router;
