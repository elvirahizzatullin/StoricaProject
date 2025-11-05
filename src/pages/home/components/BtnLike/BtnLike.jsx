import { Heart } from "lucide-react"
import styles from './BtnLike.module.css'
import { useState } from "react"
export default function BtnLike(){
    const[isActive, setIsActive] = useState(true)
    return(
        <button onClick={()=>{setIsActive(!isActive)}} className={styles.btnLike}><Heart className={isActive ? null : styles.iconUnLike}/></button>
    )
}