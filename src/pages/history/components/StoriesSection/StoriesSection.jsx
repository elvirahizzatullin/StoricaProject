import StoryCard from '../StoryCard/StoryCard'
import styles from './StoriesSection.module.css'

export default function StoriesSection({ stories }) {
  return (
    <div className={styles.section}>
      <h2 className={styles.sectionTitle}>This Week</h2>
      <p className={styles.sectionSubtitle}>Today</p>
      
      {stories.filter(s => s.section === 'today').map(story => (
        <StoryCard key={story.id} story={story} />
      ))}

      <p className={styles.sectionSubtitle}>Yesterday</p>
      
      {stories.filter(s => s.section === 'yesterday').map(story => (
        <StoryCard key={story.id} story={story} />
      ))}

      <p className={styles.sectionSubtitle}>Mon</p>
      
      {stories.filter(s => s.section === 'mon').map(story => (
        <StoryCard key={story.id} story={story} />
      ))}
    </div>
  )
}
