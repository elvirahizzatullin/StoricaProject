import { CardsBar } from '../../../home/components/CardsBar/CardsBar';
import styles from './ClubStories.module.css';

export function ClubStories() {
    return (
        <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Featured Stories</h2>
            <CardsBar/>
        </section>
    );
}
