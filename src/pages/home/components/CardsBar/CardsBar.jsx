import { Card } from "../Card/Card";
import styles from "./CardsBar.module.css";
import { ChevronLeft } from "lucide-react";
import { ChevronRight } from "lucide-react";
import { Button } from "../../../../components/Button/Button";
import { useEffect, useRef, useState } from "react";

const books = [{img: "src/assets/book.jpg", title: "The Enchanted Forest", description: "A journey through magical woods", author: "J. Doe"},
                {img: "src/assets/book2.jpg", title: "Mysteries of the Deep", description: "Exploring the ocean's secrets", author: "A. Smith"},
                {img: "src/assets/book3.jpg", title: "Skyward Bound", description: "Adventures among the clouds", author: "L. Johnson"},
                {img: "src/assets/book4.jpg", title: "Skyward Bound", description: "Adventures among the clouds", author: "L. Johnson"},
                {img: "src/assets/book5.jpg", title: "Skyward Bound", description: "Adventures among the clouds", author: "L. Johnson"},
                {img: "src/assets/book6.jpg", title: "Skyward Bound", description: "Adventures among the clouds", author: "L. Johnson"},
                {img: "src/assets/book7.jpg", title: "Skyward Bound", description: "Adventures among the clouds", author: "L. Johnson"},
                {img: "src/assets/book8.jpg", title: "Skyward Bound", description: "Adventures among the clouds", author: "L. Johnson"}];

                
export function CardsBar(props){
    const [isLeftBtnShow, setIsLeftBtnShow] = useState(false)
    const [isRightBtnShow, setIsRightBtnShow] = useState(false)
    const refCards = useRef();
    const scrollLeft = () => {
        if(refCards.current){
            refCards.current.scrollLeft -= 250;
            setTimeout(hideBtn,300)
        }
    }
    const scrollRight = () => {
        if(refCards.current){
            refCards.current.scrollLeft += 250;
            setTimeout(hideBtn,300)
        }
    }
    const hideBtn = () => {
        if(refCards.current){
            const {scrollLeft, scrollWidth, clientWidth} = refCards.current
            const max = scrollWidth - clientWidth;
            setIsLeftBtnShow(scrollLeft>0)
            setIsRightBtnShow(scrollLeft<max-20)
        }
    }
    useEffect(()=>{hideBtn()},[])
    return(
        <div className={styles.cardsBar}>
            {isLeftBtnShow && (
            <Button onClick={()=>{scrollLeft()}} className={styles.btnL} icon={<ChevronLeft size={30}/>}/>
            )}
            <p>{props.title || null}</p>
            <div ref={refCards} className={styles.cards}>
                {books.map((book, index) => 
                    <Card key={index}   
                        img={book.img}
                        title={book.title}
                        description={book.description}
                        author={book.author}
                    />
                )}
            </div> 
            {isRightBtnShow && (
                <Button onClick={()=>{scrollRight()}} className={styles.btnR} icon={<ChevronRight size={30}/>}/>
            )}
        </div>
    )
 }
