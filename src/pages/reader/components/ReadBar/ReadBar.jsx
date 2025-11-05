import styles from "./ReadBar.module.css";
import { Button } from "../../../../components/Button/Button.jsx";
import { ChevronLeft, ChevronRight } from "lucide-react";
export function ReadBar() {
    return(
        <div className={styles.readBar}>
            <div className={styles.topReadBar}>
                    <div className={styles.chapterBar}>
                        <p className={styles.chapterName}>Chapter 1· A Door of Flames</p>
                        <div className={styles.chapterInfo}>
                            <p>Fantasy</p>
                        </div>
                    </div>
                <p className={styles.mainText}>
                    Following the raven, Ember reached the old
                    aqueduct where firelight pooled in shallow arches.
                    The capsule rattled again as if urging haste.<br/>
                    The stones ahead were scored with sigils that
                    thrummed to her touch. Heat gathered, not burning
                    but beckoning—like a door remembering its hinge.<br/>
                    A hush swept the waterway as the sigils reoriented,
                    revealing a corridor of living flame. From somewhere
                    beyond, a second raven answered the call.<br/>
                    Following the raven, Ember reached the old
                    aqueduct where firelight pooled in shallow arches.
                    The capsule rattled again as if urging haste.<br/>
                    The stones ahead were scored with sigils that
                    thrummed to her touch. Heat gathered, not burning
                    but beckoning—like a door remembering its hinge.<br/>
                    Following the raven, Ember reached the old
                    aqueduct where firelight pooled in shallow arches.
                    The capsule rattled again as if urging haste.<br/>
                    The stones ahead were scored with sigils that
                    thrummed to her touch. Heat gathered, not burning
                    but beckoning—like a door remembering its hinge.<br/>
                    A hush swept the waterway as the sigils reoriented,
                    revealing a corridor of living flame. From somewhere
                    beyond, a second raven answered the call.<br/>
                    Following the raven, Ember reached the old
                    aqueduct where firelight pooled in shallow arches.
                    The capsule rattled again as if urging haste.<br/>
                    The stones ahead were scored with sigils that
                    thrummed to her touch. Heat gathered, not burning
                    but beckoning—like a door remembering its hinge.<br/>
                </p>
            </div>
            <div className={styles.bottomReadBar}>
                <div className={styles.btnReadBar}>
                    <Button className={styles.btnR} icon={<ChevronLeft size={20}/>} text={"Previous"}/>
                    <Button className={styles.btnR} icon={<ChevronRight size={20}/>}  text={"Next"} />
                </div>
                <div className={styles.infoReadBar}>
                    <p>Page 1 of 24</p>
                </div>
            </div>
        </div>
    )
}