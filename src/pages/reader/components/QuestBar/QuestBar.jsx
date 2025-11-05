import { Chat } from "./components/Chat/Chat";
import { LiveQuest } from "./components/LiveQuest/LiveQuest";
import styles from "./QuestBar.module.css"


export function QuestBar(){
    return(
        <div className={styles.questBar}>
            <LiveQuest/>
            <Chat/>
        </div>
    )
}