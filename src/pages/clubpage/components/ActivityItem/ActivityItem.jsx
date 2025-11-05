import styles from './ActivityItem.module.css';

export function ActivityItem({ userName, action, time }) {
    return (
        <div className={styles.activityItem}>
            <div className={styles.activityContent}>
                <p className={styles.activityText}>
                    <strong>{userName}</strong> {action}
                </p>
                <span className={styles.activityTime}>{time}</span>
            </div>
        </div>
    );
}
