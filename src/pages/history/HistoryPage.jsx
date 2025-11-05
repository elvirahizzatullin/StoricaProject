import StoriesSection from './components/StoriesSection/StoriesSection'
import QuickRevisitSection from './components/QuickRevisitSection/QuickRevisitSection'
import styles from './HistoryPage.module.css'
import Header from '../../components/Header/Header'
import SelectBarH from './components/SelectBarH/SelectBarH'
import Footer from '../../components/Footer/Footer'
import { Button } from '../../components/Button/Button'
import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function HistoryPage() {
  const navigate = useNavigate()
  const stories = [
    {
      id: 1,
      title: 'Neon Atlas',
      author: 'Jae Lin',
      chapter: 'Chapter 7 of 1832 min',
      progress: 62,
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=200&h=200&fit=crop',
      section: 'today'
    },
    {
      id: 2,
      title: 'Whisperwood',
      author: 'Elon Tan',
      chapter: 'Chapter 3 of 1218 min',
      progress: 24,
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=200&h=200&fit=crop',
      section: 'today'
    },
    {
      id: 3,
      title: 'Orbitfall',
      author: 'Rin Park',
      chapter: 'Chapter 10 of 20 41 min',
      completed: true,
      image: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=200&h=200&fit=crop',
      section: 'yesterday'
    },
    {
      id: 4,
      title: 'The Quest of Ember',
      author: 'Liora Feld',
      chapter: 'Chapter 1 of 1412 min',
      started: true,
      image: 'https://images.unsplash.com/photo-1464802686167-b939a6910659?w=200&h=200&fit=crop',
      section: 'mon'
    }
  ]

  const clubs = [
    {
      id: 5,
      title: 'Weekend Fantasy Club',
      subtitle: 'Club Session · 2d ago 54 min',
      action: 'Open Club',
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=200&h=200&fit=crop',
      section: 'quick'
    }
  ]

  const authors = [
    {
      id: 6,
      title: 'Author: Jae Lin',
      subtitle: 'Viewed Profile · 3d ago',
      action: 'View Profile',
      image: 'src/assets/ava.jpg',
      section: 'quick'
    }
  ]

  return (
    <div className={styles.page}>
      
      <Header isLeftArrow={true} className={styles.hisHeader}/>
      <div className={styles.topHistory}>
        <p>Review History</p>
        <SelectBarH/>
      </div>
      <div className={styles.sections}>
        <StoriesSection stories={stories}/>
        <QuickRevisitSection clubs={clubs} authors={authors}/>
      </div>
      <Footer/>
    </div>
  )
}
