const express = require('express');
const router = express.Router();
const {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    toggleTaskStatus,
    deleteTask,
    getTaskStats,
} = require('../controllers/taskController');

/**
 * Task Routes
 * RESTful API endpoints for task management
 */

// Statistics route (must be before /:id to avoid conflict)
router.get('/stats', getTaskStats);

// Main CRUD routes
router.route('/')
    .get(getAllTasks)      // GET /api/tasks - Get all tasks
    .post(createTask);     // POST /api/tasks - Create new task

router.route('/:id')
    .get(getTaskById)      // GET /api/tasks/:id - Get single task
    .put(updateTask)       // PUT /api/tasks/:id - Update task
    .delete(deleteTask);   // DELETE /api/tasks/:id - Delete task

// Status toggle route
router.patch('/:id/status', toggleTaskStatus); // PATCH /api/tasks/:id/status

module.exports = router;
