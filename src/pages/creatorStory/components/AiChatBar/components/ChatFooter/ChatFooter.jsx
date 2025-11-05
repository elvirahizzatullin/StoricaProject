import { Button } from "../../../../../../components/Button/Button";
import styles from "./ChatFooter.module.css"
export function ChatFooter(){
    return(
        <div className={styles.chatFooter}>
            <textarea className={styles.chatT} placeholder="Ask the assistant for help.."></textarea>
            <Button text={"Send"}/>
        </div>
    )
}