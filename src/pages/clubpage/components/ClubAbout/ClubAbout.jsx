import { Award, BookOpen, Calendar } from 'lucide-react';
import { ClubHighlight } from '../ClubHighlight/ClubHighlight';
import styles from './ClubAbout.module.css';

export function ClubAbout({ title }) {
    const highlights = [
        {
            icon: Award,
            title: "Active Community",
            description: "Engage with fellow readers daily"
        },
        {
            icon: BookOpen,
            title: "Curated Content",
            description: "Hand-picked stories for members"
        },
        {
            icon: Calendar,
            title: "Regular Events",
            description: "Weekly discussions and challenges"
        }
    ];

    return (
        <section className={styles.section}>
            <h2 className={styles.sectionTitle}>About This Club</h2>
            <p className={styles.aboutText}>
                Welcome to {title}! This is a vibrant community of readers who share a passion for 
                immersive storytelling and engaging discussions. Join us for weekly reading sessions, 
                exclusive author Q&As, and collaborative story challenges.
            </p>
            <div className={styles.highlights}>
                {highlights.map((highlight, index) => (
                    <ClubHighlight
                        key={index}
                        icon={highlight.icon}
                        title={highlight.title}
                        description={highlight.description}
                    />
                ))}
            </div>
        </section>
    );
}
