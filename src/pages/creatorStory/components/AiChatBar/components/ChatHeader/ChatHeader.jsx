import { Sparkles } from "lucide-react"
import styles from "./ChatHeader.module.css"
export function ChatHeader(){
    return(
        <div className={styles.chatHeader}>
            <div className={styles.hChat}>
                <Sparkles size={50}/>
                <p>Al Writing Assistant</p>
            </div>
            <p>Pro tip: Ask for three plot twists and pick your favorite.</p>
        </div>
    )
}