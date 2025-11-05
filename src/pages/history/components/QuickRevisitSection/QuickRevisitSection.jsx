import StoryCard from '../StoryCard/StoryCard'
import styles from './QuickRevisitSection.module.css'

export default function QuickRevisitSection({ clubs, authors }) {
  return (
    <div className={styles.section}>
      <h2 className={styles.sectionTitle}>Quick Revisit</h2>
      
      {clubs.map(club => (
        <StoryCard key={club.id} story={club} />
      ))}

      {authors.map(author => (
        <StoryCard key={author.id} story={author} />
      ))}
    </div>
  )
}
