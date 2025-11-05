import styles from "./TableOfContents.module.css";
import { ChapterRow } from "../ChapterRow/ChapterRow.jsx";
import { ProgressBar } from "../../../../components/ProgressBar/ProgressBar.jsx";
import {Target} from "lucide-react"
const chapters = [{num:"1", title:"Ember in the Ashes"},
                    {num:"2", title:"The Hidden Flame"},
                    {num:"3", title:"Embers of Destiny"},
                    {num:"4", title:"The Fire Within"}];

export function TableOfContents() {
    return (
        <div className={styles.tableOfContents}>
            <p className={styles.hCont}>Title of Contents</p>
            {chapters.map(chapter =>
                <ChapterRow
                    num={`${chapter.num}.`}
                    title={chapter.title}/>
            )}
            <div className={styles.pr}>
                <Target strokeWidth={1.2} />
                <p>Progress</p>
            </div>
            <ProgressBar/>
            <div className={styles.quantPr}>
                <p>Pages read</p>
                <p>15/36</p>
            </div>
            
        </div>
    )
}