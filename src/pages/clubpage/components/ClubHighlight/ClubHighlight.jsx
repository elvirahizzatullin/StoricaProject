import styles from './ClubHighlight.module.css';

export function ClubHighlight({ icon: Icon, title, description }) {
    return (
        <div className={styles.highlight}>
            <Icon className={styles.highlightIcon} />
            <div>
                <h3>{title}</h3>
                <p>{description}</p>
            </div>
        </div>
    );
}
