import styles from './Header.module.css'
import LogoName from '../LogoName/LogoName'
import SearchBar from '../SearchBar/SearchBar'
import { Button } from '../Button/Button'
import { Heart } from 'lucide-react'
import { History } from 'lucide-react'
import {PlusIcon} from 'lucide-react'
import { UserCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useModal } from '../../ModalContext'
import { ArrowLeft } from 'lucide-react'
export default function Header(props){
    const navigate = useNavigate();
    const {open} = useModal();
    return(
        <div className={`${styles.header} ${props.className}`}>
            <div className={styles.logoSearch}>
                {props.isLeftArrow &&(
                    <Button onClick={()=>{navigate(-1)}} className={styles.hisLeft} icon={<ArrowLeft/>}/>
                )} 
                <LogoName/>
                <SearchBar/>
            </div>
            <div className={styles.btnGroup}>
                <Button onClick={()=>{navigate("/FavoriteBooks")}} icon={<Heart/>} text={"Favorites"}/>
                <Button onClick={()=>{navigate("/HistoryPage")}} icon={<History/>} text={"History"}/>
                <Button onClick={()=>{navigate("/CreatorStory")}} icon={<PlusIcon/>} text={"Add Story"}/>
                <Button onClick={open} icon={<UserCircle/>}/>
            </div>
        </div>
    )
}
