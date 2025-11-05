import { Button } from '../../../../components/Button/Button';
import { Users, BookOpen, Calendar } from 'lucide-react';
import styles from './ClubHero.module.css';

export function ClubHero({ img, title, description, author }) {
    return (
        <div className={styles.clubHero}>
            <div className={styles.clubImageContainer}>
                <img src={img} alt={title} className={styles.clubImage} />
            </div>
            <div className={styles.clubMainInfo}>
                <h1 className={styles.clubTitle}>{title}</h1>
                <p className={styles.clubDescription}>{description}</p>
                <p className={styles.clubAuthor}>Created by {author}</p>
                <div className={styles.clubStats}>
                    <div className={styles.stat}>
                        <Users size={20} />
                        <span>1.2K Members</span>
                    </div>
                    <div className={styles.stat}>
                        <BookOpen size={20} />
                        <span>45 Stories</span>
                    </div>
                    <div className={styles.stat}>
                        <Calendar size={20} />
                        <span>Weekly Meetups</span>
                    </div>
                </div>
                <div className={styles.actionButtons}>
                    <Button className={styles.joinBtn} text="Join Club" />
                    <Button className={styles.shareBtn} text="Share" />
                </div>
            </div>
        </div>
    );
}
