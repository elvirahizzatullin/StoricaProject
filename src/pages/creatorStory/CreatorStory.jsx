import { WHeader } from "../../components/WHeader/WHeader"
import { AiChatBar } from "./components/AiChatBar/AiChatBar"
import styles from "./CreatorStory.module.css"
import { CreatorStoryBar } from "./components/CreatorBar/CreatorStoryBar"
import Footer from "../../components/Footer/Footer"
export function CreatorStory(){
    return(
        <div className={styles.creatorStory}>
            <WHeader/>
            <div className={styles.creatorStoryBars}>
                <CreatorStoryBar/>
                <AiChatBar/>
            </div>
            <Footer/>
        </div>

    )
}