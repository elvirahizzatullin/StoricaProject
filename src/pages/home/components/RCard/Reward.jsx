import styles from './Reward.module.css'
export function Reward(props){
    return(
        <div className={styles.reward}>
            <img className={styles.rewardIcon} src={props.icon}/>
            <div className={styles.rewardInfo}>
                <p>{props.title}</p>
                <p>{props.description}</p>
                <p className={styles.prize}>{props.reward}</p>
            </div>
        </div>
    )
}
