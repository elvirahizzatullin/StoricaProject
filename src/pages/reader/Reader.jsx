import Footer from "../../components/Footer/Footer.jsx";
import { TopBar } from "../../components/RHeader/TopBar.jsx";
import styles from "./Reader.module.css";

import { QuestBar } from "./components/QuestBar/QuestBar.jsx";
import {ReadBar} from "./components/ReadBar/ReadBar.jsx";

import { TableOfContents } from "./components/TableOfContents/TableOfContents.jsx";

export default function Reader() {
    return(
        <div className={styles.reader}>
            <TopBar title={"The Quest of Ember"} chapter={"Immersive Reading  Chapter 1"}/>
            <div className={styles.allBar}>
                <TableOfContents/>  
                <ReadBar/>
                <QuestBar/>  
            </div>  
            <Footer/>
        </div>
    )
}