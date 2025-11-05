import { UserCircle } from "lucide-react";
import { Button } from "../Button/Button.jsx";
import { Share2 } from "lucide-react";
import { Bookmark } from "lucide-react";
import { ArrowLeft } from "lucide-react";
import styles from "./TopBar.module.css"
import { useNavigate } from "react-router-dom"
import { useModal } from '../../ModalContext.jsx'

export function TopBar(props) {
    const navigate = useNavigate()
    const {open} = useModal();
    return(
        <div className={styles.topBar}>
            <div className={styles.topBarLeft}>
                <Button onClick={()=>{navigate(-1)}} icon={<ArrowLeft/>}/>
                <div className={styles.titleChapter}>
                    <p>{props.title}</p>
                    <p>{props.chapter}</p>
                </div>
            </div>
            <div className={styles.topBarRight}>
                <Button className={styles.btnLeft} icon={<Share2/>} text={"Share"}/>
                <Button className={styles.btnLeft} icon={<Bookmark/>} text={"Bookmark"}/>
                <Button onClick={open} icon={<UserCircle/>}/>
            </div>
        </div>
    )
}