import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { useTasks } from './hooks/useTasks';
import Header from './components/Header/Header';
import TaskForm from './components/TaskForm/TaskForm';
import FilterSort from './components/FilterSort/FilterSort';
import TaskList from './components/TaskList/TaskList';
import styles from './App.module.css';

/**
 * Main App Component
 * Orchestrates the entire application
 */

function App() {
    const {
        tasks,
        loading,
        error,
        stats,
        createTask,
        updateTask,
        toggleTaskStatus,
        deleteTask,
        refreshTasks,
    } = useTasks();

    const [filter, setFilter] = useState('all');
    const [sortBy, setSortBy] = useState('newest');

    const handleCreateTask = async (taskData) => {
        await createTask(taskData);
    };

    return (
        <ThemeProvider>
            <div className={styles.app}>
                <Header stats={stats} />

                <main className={styles['main-content']}>
                    <TaskForm onSubmit={handleCreateTask} />

                    <FilterSort
                        filter={filter}
                        setFilter={setFilter}
                        sortBy={sortBy}
                        setSortBy={setSortBy}
                    />

                    <TaskList
                        tasks={tasks}
                        loading={loading}
                        error={error}
                        filter={filter}
                        sortBy={sortBy}
                        onToggle={toggleTaskStatus}
                        onUpdate={updateTask}
                        onDelete={deleteTask}
                        onRetry={refreshTasks}
                    />
                </main>

                <footer className={styles['app-footer']}>
                    <div className={styles['footer-content']}>
                        <p>
                            <strong>TaskMaster Pro</strong> - Built with ❤️ by <strong>Deepu KC</strong>
                        </p>
                        <p>Using the MERN Stack | © 2026 All rights reserved.</p>
                    </div>
                </footer>
            </div>
        </ThemeProvider>
    );
}

export default App;
