import { Button } from "../../../../components/Button/Button";
import styles from "./Author.module.css"
export function Author(props){
    return(
        <div className={styles.author}>
            <p>{props.name}</p>
            <Button text={"View stories"}/>
        </div>
    )
}