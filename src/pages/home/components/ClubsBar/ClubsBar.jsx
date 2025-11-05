import styles from './ClubsBar.module.css'
import { Club } from '../Club/Club.jsx';
import { ChevronLeft } from "lucide-react";
import { ChevronRight } from "lucide-react";
import { Button } from '../../../../components/Button/Button.jsx';
const club = [{img: "src/assets/book.jpg", title: "The Enchanted Forest", description: "A journey through magical woods", author: "J. Doe"},
               {img: "src/assets/book2.jpg", title: "Mysteries of the Deep", description: "Exploring the ocean's secrets", author: "A. Smith"},
               {img: "src/assets/book3.jpg", title: "Skyward Bound", description: "Adventures among the clouds", author: "L. Johnson"}];
export function ClubsBar(props){
    return(
        <div className={styles.clubsBar}>
            <p>{props.title || null}</p>
            <div className={styles.clubs}>
                <Button className={styles.btnL} icon={<ChevronLeft size={30}/>}/>
                {club.map(club => 
                <Club className={styles.club}
                img={club.img}
                title={club.title}
                description={club.description}
                author={club.author}
            />
            )}
            <Button className={styles.btnR} icon={<ChevronRight size={30}/>}/>
            </div>
        </div>
    )
}