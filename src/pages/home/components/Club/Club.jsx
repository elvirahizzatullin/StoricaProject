import { Button } from "../../../../components/Button/Button";
import styles from "./Club.module.css";
import { useNavigate } from "react-router-dom";

export function Club(props){
    const navigate = useNavigate();
    
    const handleViewClub = () => {
        navigate("/ClubPage", {
            state: {
                img: props.img,
                title: props.title,
                description: props.description,
                author: props.author
            }
        });
    };
    
    return(
        <div className={styles.club}>
            <div className={styles.clubImgContainer}>
                <img className={styles.clubImg} src={props.img}/>
            </div>
            <div className={styles.clubDetailsV}>
                <div className={styles.clubInfo}>
                    <p className={styles.clubTitle}>{props.title}</p>
                    <p className={styles.clubDiscription}>{props.description}. By {props.author}</p>
                </div>
                <div className={styles.view}>
                    <Button onClick={handleViewClub} className={styles.viewBtn} text={"View Club"}/>
                </div>
            </div>
        </div>
    )
}