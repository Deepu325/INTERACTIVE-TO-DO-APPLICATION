import React, { useState } from 'react';
import styles from './TaskItem.module.css';

/**
 * TaskItem Component
 * Displays individual task with edit/delete actions
 */

const TaskItem = ({ task, onToggle, onUpdate, onDelete }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState({
        title: task.title,
        description: task.description,
        priority: task.priority,
    });
    const [isDeleting, setIsDeleting] = useState(false);

    const handleToggle = async () => {
        try {
            await onToggle(task._id);
        } catch (error) {
            console.error('Error toggling task:', error);
        }
    };

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleCancelEdit = () => {
        setIsEditing(false);
        setEditData({
            title: task.title,
            description: task.description,
            priority: task.priority,
        });
    };

    const handleSaveEdit = async () => {
        try {
            await onUpdate(task._id, editData);
            setIsEditing(false);
        } catch (error) {
            console.error('Error updating task:', error);
        }
    };

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            try {
                setIsDeleting(true);
                await onDelete(task._id);
            } catch (error) {
                console.error('Error deleting task:', error);
                setIsDeleting(false);
            }
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 0) {
            return 'Today';
        } else if (diffDays === 1) {
            return 'Yesterday';
        } else if (diffDays < 7) {
            return `${diffDays} days ago`;
        } else {
            return date.toLocaleDateString();
        }
    };

    return (
        <div
            className={`${styles['task-item']} ${task.status === 'completed' ? styles.completed : ''
                } ${styles[`priority-${task.priority}`]}`}
        >
            {!isEditing ? (
                <>
                    <div className={styles['task-header']}>
                        <div className={styles['task-left']}>
                            <div className={styles['checkbox-wrapper']}>
                                <input
                                    type="checkbox"
                                    className={styles.checkbox}
                                    checked={task.status === 'completed'}
                                    onChange={handleToggle}
                                    aria-label={`Mark task as ${task.status === 'completed' ? 'pending' : 'completed'
                                        }`}
                                />
                            </div>

                            <div className={styles['task-content']}>
                                <h3
                                    className={`${styles['task-title']} ${task.status === 'completed' ? styles.completed : ''
                                        }`}
                                >
                                    {task.title}
                                </h3>

                                {task.description && (
                                    <p className={styles['task-description']}>{task.description}</p>
                                )}

                                <div className={styles['task-meta']}>
                                    <span className={`badge badge-${task.priority}`}>
                                        {task.priority === 'high' && '🔴'}
                                        {task.priority === 'medium' && '🟡'}
                                        {task.priority === 'low' && '🟢'}
                                        {' '}{task.priority}
                                    </span>
                                    <span className={`badge badge-${task.status}`}>
                                        {task.status}
                                    </span>
                                    <span className={styles['task-date']}>
                                        📅 {formatDate(task.createdAt)}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className={styles['task-actions']}>
                            <button
                                className={`${styles['action-btn']} ${styles['edit-btn']}`}
                                onClick={handleEdit}
                                aria-label="Edit task"
                            >
                                ✏️ Edit
                            </button>
                            <button
                                className={`${styles['action-btn']} ${styles['delete-btn']}`}
                                onClick={handleDelete}
                                disabled={isDeleting}
                                aria-label="Delete task"
                            >
                                {isDeleting ? '...' : '🗑️ Delete'}
                            </button>
                        </div>
                    </div>
                </>
            ) : (
                <div className={styles['edit-form']}>
                    <div className="form-group">
                        <label className="form-label">Task Title</label>
                        <input
                            type="text"
                            className="form-input"
                            value={editData.title}
                            onChange={(e) =>
                                setEditData({ ...editData, title: e.target.value })
                            }
                            maxLength={100}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Description</label>
                        <textarea
                            className="form-textarea"
                            value={editData.description}
                            onChange={(e) =>
                                setEditData({ ...editData, description: e.target.value })
                            }
                            maxLength={500}
                            rows={3}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Priority</label>
                        <select
                            className="form-select"
                            value={editData.priority}
                            onChange={(e) =>
                                setEditData({ ...editData, priority: e.target.value })
                            }
                        >
                            <option value="low">🟢 Low</option>
                            <option value="medium">🟡 Medium</option>
                            <option value="high">🔴 High</option>
                        </select>
                    </div>

                    <div className={styles['edit-actions']}>
                        <button className="btn btn-success" onClick={handleSaveEdit}>
                            💾 Save Changes
                        </button>
                        <button className="btn btn-outline" onClick={handleCancelEdit}>
                            Cancel
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TaskItem;
