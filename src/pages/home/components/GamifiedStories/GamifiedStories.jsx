import { BtnRead } from "../../../../components/BtnRead/BtnRead";
import { Button } from "../../../../components/Button/Button";
import BtnLike from "../BtnLike/BtnLike";
import styles from './GamifiedStories.module.css'
import { ChevronLeft } from "lucide-react";
import { ChevronRight } from "lucide-react";

export default function GamifiedStories(props){
    return(
        <div className={styles.mainGC}>
            <Button className={styles.btnL} icon={<ChevronLeft size={30}/>}/>
            <div className={styles.gamifiedStories}>
                
                <img className={styles.gImg} src={props.img}/>
                <div className={styles.gDiscrB}>
                    <div className={styles.gText}>
                        <p className={styles.gT}>{props.title}</p>
                        <p className={styles.gA}>by {props.author}</p>
                        <p className={styles.gD}>{props.discription}</p>
                    </div>
                    <div className={styles.gBtns}>
                        <BtnRead/>
                        <BtnLike/>
                    </div>
                </div>
                
            </div>
            <Button className={styles.btnR} icon={<ChevronRight size={30}/>}/>
        </div>
    )
}