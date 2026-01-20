import { useState, useEffect, useCallback } from 'react';
import { taskAPI } from '../services/api';

/**
 * Custom Hook for Task Management
 * Handles all task-related operations and state
 */

export const useTasks = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [stats, setStats] = useState(null);

    // Fetch all tasks
    const fetchTasks = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await taskAPI.getAllTasks();
            setTasks(response.data || []);
        } catch (err) {
            setError(err.message);
            console.error('Error fetching tasks:', err);
        } finally {
            setLoading(false);
        }
    }, []);

    // Fetch task statistics
    const fetchStats = useCallback(async () => {
        try {
            const response = await taskAPI.getTaskStats();
            setStats(response.data);
        } catch (err) {
            console.error('Error fetching stats:', err);
        }
    }, []);

    // Create new task
    const createTask = async (taskData) => {
        try {
            setError(null);
            const response = await taskAPI.createTask(taskData);
            setTasks((prevTasks) => [response.data, ...prevTasks]);
            await fetchStats();
            return response.data;
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    // Update task
    const updateTask = async (id, taskData) => {
        try {
            setError(null);
            const response = await taskAPI.updateTask(id, taskData);
            setTasks((prevTasks) =>
                prevTasks.map((task) => (task._id === id ? response.data : task))
            );
            await fetchStats();
            return response.data;
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    // Toggle task status
    const toggleTaskStatus = async (id) => {
        try {
            setError(null);
            const response = await taskAPI.toggleTaskStatus(id);
            setTasks((prevTasks) =>
                prevTasks.map((task) => (task._id === id ? response.data : task))
            );
            await fetchStats();
            return response.data;
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    // Delete task
    const deleteTask = async (id) => {
        try {
            setError(null);
            await taskAPI.deleteTask(id);
            setTasks((prevTasks) => prevTasks.filter((task) => task._id !== id));
            await fetchStats();
        } catch (err) {
            setError(err.message);
            throw err;
        }
    };

    // Initial fetch
    useEffect(() => {
        fetchTasks();
        fetchStats();
    }, [fetchTasks, fetchStats]);

    return {
        tasks,
        loading,
        error,
        stats,
        createTask,
        updateTask,
        toggleTaskStatus,
        deleteTask,
        refreshTasks: fetchTasks,
    };
};
