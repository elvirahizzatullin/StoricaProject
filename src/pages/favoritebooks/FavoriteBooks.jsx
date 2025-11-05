import { Factory } from "lucide-react";
import Header from "../../components/Header/Header";
import { CardsBar } from "../home/components/CardsBar/CardsBar";
import { ClubsBar } from "../home/components/ClubsBar/ClubsBar";
import { FavoriteAuthors } from "./components/FavoriteAuthors/FavoriteAuthors";
import Footer from "../../components/Footer/Footer";

export function FavoriteBooks(){
    return(
        <div>
            <Header isLeftArrow={true}/>
            <CardsBar title={"Favorite Stories"}/>
            <ClubsBar title={"Favorite Clubs"}/>
            <FavoriteAuthors/>
            <Footer/>
        </div>
    )
}