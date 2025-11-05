import { useLocation } from 'react-router-dom';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import styles from './ClubPage.module.css';
import { ClubHero } from './components/ClubHero/ClubHero';
import { ClubAbout } from './components/ClubAbout/ClubAbout';
import { ClubStories } from './components/ClubStories/ClubStories';
import { ClubActivity } from './components/ClubActivity/ClubActivity';

export function ClubPage() {
    const location = useLocation();
    const { img, title, description, author } = location.state || {
        img: "src/assets/book.jpg",
        title: "The Enchanted Forest",
        description: "A journey through magical woods",
        author: "J. Doe"
    };

    return (
        <div className={styles.page}>
            <Header isLeftArrow={true} />
            
            <ClubHero 
                img={img}
                title={title}
                description={description}
                author={author}
            />

            <div className={styles.clubContent}>
                <ClubAbout title={title} />
                <ClubStories />
                <ClubActivity />
            </div>

            <Footer />
        </div>
    );
}
