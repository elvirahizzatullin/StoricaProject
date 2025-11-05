import styles from "./CreatorBarWrite.module.css"
export function CreatorBarWrite(){
    return(
        <div className={styles.tBar}>
            <textarea className={styles.wrTa} placeholder="Start writing your story here. Use the toolbar for formatting, or ask the Al for plot ideas, character arcs, and more."></textarea>
        </div>
    )
}