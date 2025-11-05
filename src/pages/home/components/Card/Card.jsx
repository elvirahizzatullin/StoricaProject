import { BtnRead } from "../../../../components/BtnRead/BtnRead";
import BtnLike from "../BtnLike/BtnLike";
import styles from "./Card.module.css";

export function Card(props){
    return(
        <div className={`${styles.card} ${props.className}`}>
            <div className={styles.cardImgContainer}>
                <img className={styles.cardImg} src={props.img}/>
                <div className={styles.cardInfo}>
                    <p>{props.title}</p>
                    <p>{props.description}. By {props.author}</p>
                </div>
            </div>
            <div className={styles.cardBtns}>
                <BtnRead/>
                <BtnLike/>
            </div>
        </div>
    )
}