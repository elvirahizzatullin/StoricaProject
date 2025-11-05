import { Button } from "../../../../components/Button/Button";
import { Star } from "lucide-react";
import styles from './RewardRow.module.css' 


export function RewardRow(props){
    return(
        <div className={styles.rewardRow}>
            <div className={styles.rowLeft}>
                <p className={styles.num}>{props.num}</p>
                <p>@{props.userName}</p>
                <Button className={styles.star} icon={<Star/>}/>
            </div>
            <p>{props.medal}</p>
        </div>
    )
}