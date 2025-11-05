import {Author} from "../Author/Author"
import styles from "./FavoriteAuthors.module.css"
const authorArr = [{name:"Liora Feld"}, {name:"Jae Lin"}, {name:"Elen Tan"}]
export function FavoriteAuthors(){
    return(
        <div className={styles.favoriteAuthors}>
            <p>Favorite Authors</p>
            <div className={styles.authors}>
                {authorArr.map((author)=>
                <Author name={author.name}/>
                )}
            </div>
        </div>
    )
}