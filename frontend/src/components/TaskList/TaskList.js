import React, { useMemo } from 'react';
import TaskItem from '../TaskItem/TaskItem';
import styles from './TaskList.module.css';

/**
 * TaskList Component
 * Displays filtered and sorted list of tasks
 */

const TaskList = ({
    tasks,
    loading,
    error,
    filter,
    sortBy,
    onToggle,
    onUpdate,
    onDelete,
    onRetry,
}) => {
    // Filter and sort tasks
    const processedTasks = useMemo(() => {
        let filtered = [...tasks];

        // Apply filter
        if (filter === 'completed') {
            filtered = filtered.filter((task) => task.status === 'completed');
        } else if (filter === 'pending') {
            filtered = filtered.filter((task) => task.status === 'pending');
        }

        // Apply sorting
        filtered.sort((a, b) => {
            switch (sortBy) {
                case 'newest':
                    return new Date(b.createdAt) - new Date(a.createdAt);
                case 'oldest':
                    return new Date(a.createdAt) - new Date(b.createdAt);
                case 'priority-high':
                    const priorityOrder = { high: 3, medium: 2, low: 1 };
                    return priorityOrder[b.priority] - priorityOrder[a.priority];
                case 'priority-low':
                    const priorityOrderLow = { high: 3, medium: 2, low: 1 };
                    return priorityOrderLow[a.priority] - priorityOrderLow[b.priority];
                default:
                    return 0;
            }
        });

        return filtered;
    }, [tasks, filter, sortBy]);

    // Loading state
    if (loading) {
        return (
            <div className={styles['loading-container']}>
                <div className="spinner spinner-lg"></div>
                <p className={styles['loading-text']}>Loading tasks...</p>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className={styles['error-container']}>
                <div className={styles['error-icon']}>⚠️</div>
                <h3 className={styles['error-title']}>Oops! Something went wrong</h3>
                <p className={styles['error-message']}>{error}</p>
                <button className="btn btn-primary retry-btn" onClick={onRetry}>
                    🔄 Try Again
                </button>
            </div>
        );
    }

    // Empty state
    if (processedTasks.length === 0) {
        const emptyMessages = {
            all: {
                icon: '📝',
                title: 'No tasks yet',
                message: 'Create your first task to get started!',
            },
            completed: {
                icon: '✅',
                title: 'No completed tasks',
                message: 'Complete some tasks to see them here.',
            },
            pending: {
                icon: '⏳',
                title: 'No pending tasks',
                message: 'Great job! All tasks are completed.',
            },
        };

        const emptyState = emptyMessages[filter] || emptyMessages.all;

        return (
            <div className={styles['empty-state']}>
                <div className={styles['empty-icon']}>{emptyState.icon}</div>
                <h3 className={styles['empty-title']}>{emptyState.title}</h3>
                <p className={styles['empty-message']}>{emptyState.message}</p>
            </div>
        );
    }

    // Task list
    return (
        <div className={styles['task-list']}>
            <div className={styles['list-header']}>
                <h2 className={styles['list-title']}>
                    {filter === 'all' && 'All Tasks'}
                    {filter === 'completed' && 'Completed Tasks'}
                    {filter === 'pending' && 'Pending Tasks'}
                </h2>
                <span className={styles['task-count']}>
                    {processedTasks.length} {processedTasks.length === 1 ? 'task' : 'tasks'}
                </span>
            </div>

            <div className={styles['tasks-container']}>
                {processedTasks.map((task) => (
                    <TaskItem
                        key={task._id}
                        task={task}
                        onToggle={onToggle}
                        onUpdate={onUpdate}
                        onDelete={onDelete}
                    />
                ))}
            </div>
        </div>
    );
};

export default TaskList;
