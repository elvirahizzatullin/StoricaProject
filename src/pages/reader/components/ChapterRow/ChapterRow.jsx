import styles from "./ChapterRow.module.css";
export function ChapterRow(props) {
    return(
    <p className={styles.chapter}>{props.num}{props.title}</p>
    )
}