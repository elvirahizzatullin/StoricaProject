import { BookOpen, CheckCircle2, Flame } from 'lucide-react'
import {Button} from "../../../../components/Button/Button"
import styles from './StoryCard.module.css'
import { useNavigate } from 'react-router-dom'

export default function StoryCard({ story }) {
  const navigate = useNavigate();
  return (
    <div className={styles.storyCard} onClick={()=>{navigate("/Reader")}}>
      <img src={story.image} alt={story.title} className={styles.storyImage} />
      <div className={styles.storyInfo}>
        <h3 className={styles.storyTitle}>{story.title}</h3>
        <p className={styles.storyMeta}>{story.author || story.subtitle}</p>
      </div>
      {story.progress && (
        <div className={styles.storyProgress}>
          <BookOpen size={16} className={styles.progressIcon} />
          <span className={styles.progressText}>{story.progress}%</span>
        </div>
      )}
      {story.completed && (
        <div className={styles.storyStatus}>
          <CheckCircle2 size={16} className={styles.statusIcon} />
          <span className={styles.statusText}>Completed</span>
        </div>
      )}
      {story.started && (
        <div className={styles.storyStatus}>
          <Flame size={16} className={styles.statusIconStarted} />
          <span className={styles.statusText}>Started</span>
        </div>
      )}
      {story.action && (
        <Button className={styles.actionButton} text={story.action}/>
      )}
    </div>
  )
}
