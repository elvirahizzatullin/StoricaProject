import styles from './TitleBar.module.css'
export function TitleBar(props){
    return(
        <div className= {styles.titleBar}>
            <p className={styles.firstText}>{props.firstText}</p>
            <p className={styles.lastText}>{props.lastText}</p>
        </div>
    )
}
