import { useNavigate } from 'react-router-dom'
import styles from './BtnRead.module.css'
export function BtnRead(props){
    const navigate = useNavigate();
    return(
        <div>
            <button onClick={()=>{navigate("/Reader")}} className={styles.btnRead}>Read</button>
        </div>
    )
}