const Task = require('../models/Task');

/**
 * Task Controller
 * Contains all business logic for task operations
 */

/**
 * @desc    Get all tasks
 * @route   GET /api/tasks
 * @access  Public
 */
exports.getAllTasks = async (req, res, next) => {
    try {
        const tasks = await Task.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks,
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desc    Get single task by ID
 * @route   GET /api/tasks/:id
 * @access  Public
 */
exports.getTaskById = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found',
            });
        }

        res.status(200).json({
            success: true,
            data: task,
        });
    } catch (error) {
        // Handle invalid ObjectId format
        if (error.kind === 'ObjectId') {
            return res.status(404).json({
                success: false,
                message: 'Task not found',
            });
        }
        next(error);
    }
};

/**
 * @desc    Create new task
 * @route   POST /api/tasks
 * @access  Public
 */
exports.createTask = async (req, res, next) => {
    try {
        const { title, description, priority } = req.body;

        // Validation
        if (!title || title.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'Task title is required',
            });
        }

        // Create task
        const task = await Task.create({
            title: title.trim(),
            description: description ? description.trim() : '',
            priority: priority || 'medium',
        });

        res.status(201).json({
            success: true,
            message: 'Task created successfully',
            data: task,
        });
    } catch (error) {
        // Handle validation errors
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map((err) => err.message);
            return res.status(400).json({
                success: false,
                message: messages.join(', '),
            });
        }
        next(error);
    }
};

/**
 * @desc    Update task
 * @route   PUT /api/tasks/:id
 * @access  Public
 */
exports.updateTask = async (req, res, next) => {
    try {
        const { title, description, priority, status } = req.body;

        // Find task
        let task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found',
            });
        }

        // Update fields
        if (title !== undefined) task.title = title.trim();
        if (description !== undefined) task.description = description.trim();
        if (priority !== undefined) task.priority = priority;
        if (status !== undefined) task.status = status;

        // Save updated task
        await task.save();

        res.status(200).json({
            success: true,
            message: 'Task updated successfully',
            data: task,
        });
    } catch (error) {
        if (error.kind === 'ObjectId') {
            return res.status(404).json({
                success: false,
                message: 'Task not found',
            });
        }
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map((err) => err.message);
            return res.status(400).json({
                success: false,
                message: messages.join(', '),
            });
        }
        next(error);
    }
};

/**
 * @desc    Toggle task status (pending/completed)
 * @route   PATCH /api/tasks/:id/status
 * @access  Public
 */
exports.toggleTaskStatus = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found',
            });
        }

        // Toggle status
        task.status = task.status === 'pending' ? 'completed' : 'pending';
        await task.save();

        res.status(200).json({
            success: true,
            message: `Task marked as ${task.status}`,
            data: task,
        });
    } catch (error) {
        if (error.kind === 'ObjectId') {
            return res.status(404).json({
                success: false,
                message: 'Task not found',
            });
        }
        next(error);
    }
};

/**
 * @desc    Delete task
 * @route   DELETE /api/tasks/:id
 * @access  Public
 */
exports.deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found',
            });
        }

        await task.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Task deleted successfully',
            data: {},
        });
    } catch (error) {
        if (error.kind === 'ObjectId') {
            return res.status(404).json({
                success: false,
                message: 'Task not found',
            });
        }
        next(error);
    }
};

/**
 * @desc    Get task statistics
 * @route   GET /api/tasks/stats
 * @access  Public
 */
exports.getTaskStats = async (req, res, next) => {
    try {
        const total = await Task.countDocuments();
        const completed = await Task.countDocuments({ status: 'completed' });
        const pending = await Task.countDocuments({ status: 'pending' });
        const highPriority = await Task.countDocuments({ priority: 'high', status: 'pending' });

        res.status(200).json({
            success: true,
            data: {
                total,
                completed,
                pending,
                highPriority,
                completionRate: total > 0 ? ((completed / total) * 100).toFixed(1) : 0,
            },
        });
    } catch (error) {
        next(error);
    }
};
