import { Button } from "../../../../../../components/Button/Button";
import styles from "./ChatBtn.module.css"

export function ChatBtn(){
    return(
        <div className={styles.chatBtn}>
            <Button text={"Fresh ideas"}/>
            <Button text={"Dialogue"}/>
            <Button text={"Fix grammar"}/>
            <Button text={"Photo creation"}/>
        </div>
    )
}