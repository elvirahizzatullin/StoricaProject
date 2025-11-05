import styles from "./LiveQuest.module.css"
import { BookOpenCheck } from "lucide-react";
import { MessageSquare } from "lucide-react";
import { Clock } from "lucide-react";
import { LiveQuestRow } from "../LiveQuestRow/LiveQuestRow";
export function LiveQuest(){
    return(
        <div className={styles.liveQuest}>
            <p className={styles.hQuest}>Live Quests</p>
            <div className={styles.liveQuestRow}>
                <LiveQuestRow icon={<BookOpenCheck/>} title={"Finish this chapter"} points={20}/>
                <LiveQuestRow icon={<MessageSquare/>} title={"Leave a chapter comment"} points={5}/>
                <LiveQuestRow icon={<Clock/>} title={"Maintain 5-day streak"} points={2}/>
            </div>
        </div>
)
}