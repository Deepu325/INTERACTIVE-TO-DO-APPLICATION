import React from 'react';
import styles from './FilterSort.module.css';

/**
 * FilterSort Component
 * Provides filtering and sorting controls for tasks
 */

const FilterSort = ({ filter, setFilter, sortBy, setSortBy }) => {
    return (
        <div className={styles['filter-sort']}>
            <div className={styles['filter-group']}>
                <span className={styles['filter-label']}>Filter:</span>
                <div className={styles['filter-buttons']}>
                    <button
                        className={`${styles['filter-btn']} ${filter === 'all' ? styles.active : ''}`}
                        onClick={() => setFilter('all')}
                    >
                        All Tasks
                    </button>
                    <button
                        className={`${styles['filter-btn']} ${filter === 'pending' ? styles.active : ''}`}
                        onClick={() => setFilter('pending')}
                    >
                        Pending
                    </button>
                    <button
                        className={`${styles['filter-btn']} ${filter === 'completed' ? styles.active : ''}`}
                        onClick={() => setFilter('completed')}
                    >
                        Completed
                    </button>
                </div>
            </div>

            <div className={styles['sort-group']}>
                <label htmlFor="sort-select" className={styles['sort-label']}>
                    Sort By:
                </label>
                <select
                    id="sort-select"
                    className={styles['sort-select']}
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                    <option value="priority-high">Priority: High to Low</option>
                    <option value="priority-low">Priority: Low to High</option>
                </select>
            </div>
        </div>
    );
};

export default FilterSort;
