import { ActivityItem } from '../ActivityItem/ActivityItem';
import styles from './ClubActivity.module.css';

export function ClubActivity() {
    const activities = [
        {
            userName: "Sarah M.",
            action: "completed \"Whispers in the Wind\"",
            time: "2 hours ago"
        },
        {
            userName: "John D.",
            action: "started a new discussion",
            time: "5 hours ago"
        },
        {
            userName: "Emma L.",
            action: "joined the club",
            time: "1 day ago"
        }
    ];

    return (
        <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Recent Activity</h2>
            <div className={styles.activityList}>
                {activities.map((activity, index) => (
                    <ActivityItem
                        key={index}
                        userName={activity.userName}
                        action={activity.action}
                        time={activity.time}
                    />
                ))}
            </div>
        </section>
    );
}
