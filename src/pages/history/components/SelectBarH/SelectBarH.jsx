import { useEffect, useState, useRef } from "react"
import { ChevronDown } from "lucide-react"
import { ChevronUp } from "lucide-react"
import styles from "./SelectBarH.module.css"

export default function SelectBarH({onChange}){
    let[isOpen,setIsOpen] = useState(false)
    let[currentCat, setCurrentCat] = useState('All')
    let cur = useRef(null)

    useEffect(()=> {
        let handClick = (e)=>{if(cur.current && !cur.current.contains(e.target)) {
                setIsOpen(false);
            }  }
        document.addEventListener("mousedown",handClick) 
        return()=>{document.removeEventListener("mousedown",handClick)}
    },[])   
    const categories = ['All','Stories','Clubs','Authors']
    return(
        <div ref={cur} className={styles.selectBar}>
            <div 
            onClick={()=>{setIsOpen(!isOpen)}}
            className={styles.selectElement}>
            {isOpen ? <ChevronDown/>:<ChevronUp/>} {currentCat}
            </div> 
            {isOpen && (
                <div className={styles.options} >
                    {categories.map((cat)=>{
                        if(cat === currentCat) return null
                        else {return <div key={cat} className={styles.variant} 
                            onClick={()=>{
                                setCurrentCat(cat);
                                setIsOpen(false);
                            onChange(cat);
                            }}
                            >{cat}</div>
                    }
                })}    
                </div>
            )}     
        </div>
    )
}