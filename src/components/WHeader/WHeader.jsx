import { Search, UserCircle } from "lucide-react";
import { Button } from "../Button/Button.jsx";
import { ArrowLeft } from "lucide-react";
import LogoName from "../LogoName/LogoName.jsx";
import SearchBar from "../SearchBar/SearchBar.jsx";
import styles from "./WHeader.module.css"
import { useNavigate } from "react-router-dom";
import { useModal } from '../../ModalContext'

export function WHeader() {
    const navigate = useNavigate();
    const {open} = useModal();
    return(
        <div className={styles.topBar}>
            <div className={styles.topBarLeft}>
                <Button onClick={()=>{navigate(-1)}} icon={<ArrowLeft/>}/>
                <LogoName/>
                <SearchBar/>
            </div>
            <div className={styles.topBarRight}>
                <Button className={styles.btn} text={"Drafts"}/>
                <Button className={styles.btn} text={"My Stories"}/>
                <Button onClick={open} icon={<UserCircle/>}/>
            </div>
        </div>
    )
}