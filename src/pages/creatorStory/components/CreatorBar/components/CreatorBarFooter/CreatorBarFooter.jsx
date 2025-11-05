import { Button } from "../../../../../../components/Button/Button";
import { ProgressBar } from "../../../../../../components/ProgressBar/ProgressBar";
import styles from "./CreatorBarFooter.module.css"

export function CreatorBarFooter(){
    return(
        <div className={styles.crFooter}>
            <div className={styles.f}>
                <ProgressBar/>
                <p>35% 820 words</p>
            </div>
            <div className={styles.f}>
                <Button className={styles.btnF} text={"Save Draft"}/>
                <Button className={styles.btnF} text={"Publish"}/>
            </div>
        </div>
    )
}