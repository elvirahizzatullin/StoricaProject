import { CreatorBarFooter } from "./components/CreatorBarFooter/CreatorBarFooter"
import { CreatorBarInfo } from "./components/CreatorBarInfo/CreatorBarInfo"
import { CreatorBarTools } from "./components/CreatorBarTools/CreatorBarTools"
import { CreatorBarWrite } from "./components/CreatorBarWrite/CreatorBarWrite"
import styles from "./CreatorStoryBar.module.css"
export function CreatorStoryBar(){
    return(
        <div className={styles.creatorStory}>
            <CreatorBarInfo/>
            <CreatorBarTools/>
            <CreatorBarWrite/>
            <CreatorBarFooter/>
        </div>
    )
}