import { Search } from 'lucide-react'
import styles from './SearchBar.module.css'
export default function SearchBar(props){
    return(
        <div className={`${styles.searchBar} ${props.className}`}>
            <Search className={styles.searchIcon}/>
            <input className={styles.searchInput} type="text" placeholder="Search books, authors, or genres..."/>
        </div>
    )
}