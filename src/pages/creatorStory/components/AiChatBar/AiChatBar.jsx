import { ChatHeader } from "./components/ChatHeader/ChatHeader";
import styles from "./AiChatBar.module.css"
import { ChatBtn } from "./components/ChatBtn/ChatBtn";
import { ChatMessage } from "./components/ChatMessage/ChatMessage";
import { ChatFooter } from "./components/ChatFooter/ChatFooter";
export function AiChatBar(){
    return(
        <div className={styles.aiChatBar}>
            <ChatHeader/>
            <ChatBtn/>
            <ChatMessage/>
            <ChatFooter/>
        </div>
    )
}