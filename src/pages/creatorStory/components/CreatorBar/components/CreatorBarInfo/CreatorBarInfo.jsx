import SelectBar from "../SelectBar/SelectBar";
import {Button} from "../../../../../../components/Button/Button"
import { Upload } from "lucide-react";
import styles from "./CreatorBarInfo.module.css"


export function CreatorBarInfo(){
    return(
        <div className={styles.infoBar}>
            <div className={styles.infoBarLeft}>
                <div>
                    <p>Story Title</p>
                    <input className={styles.titleInput} placeholder="Untitled Story"></input>
                </div>
                <div className={styles.authGen}>
                    <div>
                        <p>Author</p>
                        <input className={styles.authorIn} placeholder="@you"></input>
                    </div>
                    <div>
                        <p>Genre</p>
                        <SelectBar/>
                    </div>
                </div>
                <div>
                    <p>Short description</p>
                    <textarea className={styles.descrTextarea} placeholder="A brief teaser about your world, characters, or conflict..."></textarea>
                </div>
            </div>
            <div className={styles.infoBarRight}>
                <div className={styles.photoDiv}>
                    <p>Cover preview will appear here</p>
                </div>
                <Button icon={<Upload/>} text={"Upload"}/>
            </div>
        </div>
    )
}