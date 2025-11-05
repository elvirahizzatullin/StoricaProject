import Header from '../../components/Header/Header.jsx'
import {TitleBar} from '../../components/TitleBar/TitleBar.jsx'
import { CardsBar } from './components/CardsBar/CardsBar.jsx'
import GamifiedStories from './components/GamifiedStories/GamifiedStories.jsx'
import { ClubsBar } from './components/ClubsBar/ClubsBar.jsx'
import { RewardCards } from './components/RCards/RewardCards.jsx'
import { RewardBord } from './components/RList/RewardBord.jsx'
import Styles from './Home.module.css'
import Footer from '../../components/Footer/Footer.jsx'
export default function Home(){
    return(
        <div>
            <Header/>
            <TitleBar firstText={"Featured Gamified Stories"} lastText={"Handpicked for you"}/>
            <GamifiedStories img={"src/assets/g1.jpg"} title={"The Quest of Ember"} author={"Liora Feld"} discription={"Embark on an interactive journey where your choices ignite ancient runes, unlock side quests, and shape the fateof a sleeping realm."}/>
            <TitleBar firstText={"Browse by Category"} lastText={"Find your next read"}/>
            <CardsBar title={"Fantasy"}/>
            <CardsBar title={"Science Fiction"}/>
            <TitleBar firstText={"Reading Clubs"} lastText={"Join communities around genres you love"}/>
            <ClubsBar/>
            <TitleBar firstText={"Your Rewards"} lastText={"Keep reading to unlock more"}/>
            <div className={Styles.rewards}>
                <RewardCards/>
                <RewardBord/>
            </div>
            <Footer/>
        </div>
    )
}