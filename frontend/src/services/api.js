import axios from 'axios';

/**
 * API Service
 * Centralized API client for all backend communication
 */

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000, // 10 seconds
});

// Request interceptor
apiClient.interceptors.request.use(
    (config) => {
        // You can add auth tokens here in the future
        // const token = localStorage.getItem('token');
        // if (token) {
        //   config.headers.Authorization = `Bearer ${token}`;
        // }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor
apiClient.interceptors.response.use(
    (response) => response.data,
    (error) => {
        const errorMessage = error.response?.data?.message || error.message || 'An error occurred';
        return Promise.reject(new Error(errorMessage));
    }
);

/**
 * Task API Methods
 */
export const taskAPI = {
    // Get all tasks
    getAllTasks: async () => {
        return await apiClient.get('/tasks');
    },

    // Get single task
    getTaskById: async (id) => {
        return await apiClient.get(`/tasks/${id}`);
    },

    // Create new task
    createTask: async (taskData) => {
        return await apiClient.post('/tasks', taskData);
    },

    // Update task
    updateTask: async (id, taskData) => {
        return await apiClient.put(`/tasks/${id}`, taskData);
    },

    // Toggle task status
    toggleTaskStatus: async (id) => {
        return await apiClient.patch(`/tasks/${id}/status`);
    },

    // Delete task
    deleteTask: async (id) => {
        return await apiClient.delete(`/tasks/${id}`);
    },

    // Get task statistics
    getTaskStats: async () => {
        return await apiClient.get('/tasks/stats');
    },
};

export default apiClient;
