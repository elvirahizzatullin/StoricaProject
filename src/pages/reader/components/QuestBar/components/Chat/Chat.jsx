import styles from "./Chat.module.css"
import { MessageCircle } from "lucide-react"
export function Chat(){
    return(
        <div className={styles.chat}>
            <p className={styles.hChat}>Club Chat</p>
            <div className={styles.chatInput}>
                <MessageCircle className={styles.messageIcon}/>
                <input className={styles.messageInput} placeholder="Add a comment"></input>
            </div>
        </div>
    )
}