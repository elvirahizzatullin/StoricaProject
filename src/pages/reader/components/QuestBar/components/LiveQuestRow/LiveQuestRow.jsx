import styles from "./LiveQuestRow.module.css"
export function LiveQuestRow(props){
    return(
        <div className={`${styles.liveQuestRow} ${props.className}`}>
            <p className={styles.quest}>{props.icon} {props.title}</p>
            <p className={styles.points}>+{props.points}</p>
        </div>
    )
}