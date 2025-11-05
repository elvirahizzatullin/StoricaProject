import styles from './Button.module.css'
export function Button(props){
    return(
        <button ref={props.ref} onClick={props.onClick} className={`${styles.btn} ${props.className}`}>{props.icon ? props.icon:null}<span className={styles.btnText}>{props.text ? props.text:null}</span></button>
    )
}