import { Button } from "../../../../components/Button/Button.jsx";
import { RewardRow } from "../RRow/RewardRow.jsx";
const rewardRows = [{num: "1", ava: "src/assets/book.jpg", userName: "Kkkkk", medal: "Gold"},
               {num: "2", ava: "src/assets/book2.jpg", userName: "mahha", medal: "Silver"},
               {num: "3", ava: "src/assets/book3.jpg", userName: "jjdsjdk", medal: "Bronze"}];
import styles from "./RewardBord.module.css"
export function RewardBord(){
    return(
    <div className={styles.rewardBord}>
        <div className={styles.buttonsReward}>
            <Button className={styles.btnW} text={"Weekly Winners"}/>
            <Button className={styles.btnM} text={"Monthly Winners"}/>
        </div>
        {rewardRows.map(row => 
        <RewardRow
            num = {row.num}
            userName = {row.userName}
            medal = {row.medal}
        />
        )}
    </div>
    )
}