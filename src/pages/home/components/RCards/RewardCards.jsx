const reward = [{icon: "src/assets/book.jpg", title: "The Enchanted Forest", description: "A journey through magical woods", reward: "10 Points"},
               {icon: "src/assets/book2.jpg", title: "Mysteries of the Deep", description: "Exploring the ocean's secrets", reward: "15 Points"},
               {icon: "src/assets/book3.jpg", title: "Skyward Bound", description: "Adventures among the clouds", reward: "20 Points"},
                {icon: "src/assets/book2.jpg", title: "Mysteries of the Deep", description: "Exploring the ocean's secrets", reward: "15 Points"}];
import styles from "./RewardCards.module.css"
import { Reward } from "../RCard/Reward";
export function RewardCards(){
    return(
    <div className={styles.rewardCards}>
        {reward.map(reward => 
        <Reward
            icon={reward.icon}
            title={reward.title}
            description={reward.description}
            reward={reward.reward}
        />
        )}
    </div>
    )
}