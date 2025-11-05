import { Button } from "../../../../../../components/Button/Button"
import {BoldIcon, Italic, Image, List, ListOrdered, Quote, SpellCheck} from "lucide-react"
import styles from "./CreatorBarTools.module.css"
export function CreatorBarTools(){
    return(
        <div className={styles.tools}>
            <Button icon={<BoldIcon/>} text={"Bold"}/>
            <Button icon={<Italic/>} text={"Italic"}/>
            <Button icon={<Image/>} text={"Image"}/>
            <Button icon={<List/>} text={"Bullets"}/>
            <Button icon={<ListOrdered/>} text={"Numbered"}/>
            <Button icon={<Quote/>} text={"Quote"}/>
            <Button icon={<SpellCheck/>} text={"Check"}/>
        </div>
    )
}