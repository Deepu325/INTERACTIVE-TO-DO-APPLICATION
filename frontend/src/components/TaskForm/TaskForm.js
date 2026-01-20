import React, { useState } from 'react';
import styles from './TaskForm.module.css';

/**
 * TaskForm Component
 * Form for creating and editing tasks
 */

const TaskForm = ({ onSubmit, initialData = null, onCancel = null }) => {
    const [formData, setFormData] = useState({
        title: initialData?.title || '',
        description: initialData?.description || '',
        priority: initialData?.priority || 'medium',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
        setError(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validation
        if (!formData.title.trim()) {
            setError('Task title is required');
            return;
        }

        if (formData.title.length > 100) {
            setError('Title cannot exceed 100 characters');
            return;
        }

        if (formData.description.length > 500) {
            setError('Description cannot exceed 500 characters');
            return;
        }

        try {
            setIsSubmitting(true);
            setError(null);
            await onSubmit(formData);

            // Show success and reset form if creating new task
            if (!initialData) {
                setSuccess(true);
                setFormData({
                    title: '',
                    description: '',
                    priority: 'medium',
                });
                setTimeout(() => setSuccess(false), 3000);
            }
        } catch (err) {
            setError(err.message || 'Failed to save task');
        } finally {
            setIsSubmitting(false);
        }
    };

    const titleCharCount = formData.title.length;
    const descCharCount = formData.description.length;

    return (
        <div className={styles['task-form']}>
            <h2 className={styles['form-title']}>
                {initialData ? '✏️ Edit Task' : '➕ Create New Task'}
            </h2>

            {error && (
                <div className={styles['error-message']}>
                    <span>⚠️</span>
                    {error}
                </div>
            )}

            {success && (
                <div className={styles['success-message']}>
                    <span>✓</span>
                    Task created successfully!
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className={styles['form-grid']}>
                    <div className={styles['form-row']}>
                        <div className={styles['form-group']}>
                            <label htmlFor="title" className="form-label">
                                Task Title *
                            </label>
                            <input
                                type="text"
                                id="title"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                className="form-input"
                                placeholder="Enter task title..."
                                maxLength={100}
                                required
                            />
                            <div
                                className={`${styles['char-count']} ${titleCharCount > 90 ? styles.danger : titleCharCount > 80 ? styles.warning : ''
                                    }`}
                            >
                                {titleCharCount}/100
                            </div>
                        </div>

                        <div className={styles['form-group']}>
                            <label htmlFor="priority" className="form-label">
                                Priority
                            </label>
                            <select
                                id="priority"
                                name="priority"
                                value={formData.priority}
                                onChange={handleChange}
                                className="form-select"
                            >
                                <option value="low">🟢 Low</option>
                                <option value="medium">🟡 Medium</option>
                                <option value="high">🔴 High</option>
                            </select>
                        </div>
                    </div>

                    <div className={styles['form-group']}>
                        <label htmlFor="description" className="form-label">
                            Description (Optional)
                        </label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            className="form-textarea"
                            placeholder="Add task details..."
                            maxLength={500}
                            rows={4}
                        />
                        <div
                            className={`${styles['char-count']} ${descCharCount > 450 ? styles.danger : descCharCount > 400 ? styles.warning : ''
                                }`}
                        >
                            {descCharCount}/500
                        </div>
                    </div>
                </div>

                <div className={styles['form-actions']}>
                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? (
                            <>
                                <span className="spinner"></span>
                                Saving...
                            </>
                        ) : initialData ? (
                            '💾 Update Task'
                        ) : (
                            '➕ Add Task'
                        )}
                    </button>

                    {onCancel && (
                        <button
                            type="button"
                            className="btn btn-outline"
                            onClick={onCancel}
                            disabled={isSubmitting}
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default TaskForm;
