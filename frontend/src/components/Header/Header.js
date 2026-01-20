import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import styles from './Header.module.css';

/**
 * Header Component
 * Displays app branding, statistics, and theme toggle
 */

const Header = ({ stats }) => {
    const { theme, toggleTheme } = useTheme();

    return (
        <header className={styles.header}>
            <div className={styles['header-content']}>
                <div className={styles['header-left']}>
                    <div>
                        <h1 className={styles.logo}>
                            <span className={styles['logo-icon']}>✓</span>
                            TaskMaster Pro
                        </h1>
                        <p className={styles.tagline}>Organize. Prioritize. Achieve.</p>
                    </div>
                </div>

                <div className={styles['header-right']}>
                    {stats && (
                        <div className={styles.stats}>
                            <div className={styles['stat-item']}>
                                <span className={styles['stat-value']}>{stats.total}</span>
                                <span className={styles['stat-label']}>Total</span>
                            </div>
                            <div className={styles['stat-item']}>
                                <span className={styles['stat-value']}>{stats.pending}</span>
                                <span className={styles['stat-label']}>Pending</span>
                            </div>
                            <div className={styles['stat-item']}>
                                <span className={styles['stat-value']}>{stats.completed}</span>
                                <span className={styles['stat-label']}>Done</span>
                            </div>
                            <div className={styles['stat-item']}>
                                <span className={styles['stat-value']}>{stats.completionRate}%</span>
                                <span className={styles['stat-label']}>Rate</span>
                            </div>
                        </div>
                    )}

                    <button
                        className={styles['theme-toggle']}
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                        title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                    >
                        {theme === 'light' ? '🌙' : '☀️'}
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
