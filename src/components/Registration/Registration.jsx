import styles from "./Registration.module.css"
import { Button } from "../Button/Button"
import { X, User, Mail, LockIcon} from "lucide-react"
import { useModal } from "../../ModalContext.jsx"
import { useState } from "react"
export function Registration(){
    const {close} = useModal();
    const [nickname, setNickname] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const send  = async () =>{await fetch('https://reqres.in/api/users', {
        method: 'POST',
        headers: {
            'Content-Type':'application/json'
        },
        body: JSON.stringify({
            nick: nickname,
            email: email,
            password:password
        })
    }).then(res => {
        return res.json()
    })
    .then(data => console.log(data))
    .catch(error=> console.log(error));
}

    return(
        <div className={styles.allR}>
            <div className={styles.registration}>
                <div className={styles.rHeader}>
                    <p>Create Account</p>
                    <Button onClick={close} icon={<X/>}/>
                </div>
                <div className={styles.rInput}>
                    <p>Nickname</p>
                    <div className={styles.in}>
                        <User className={styles.inIcon}/>
                        <input onChange={(e)=>{setNickname(e.target.value)}} className={styles.inInput} placeholder="Enter your nickname"></input>
                    </div>
                    <p>Email</p>
                    <div className={styles.in}>
                        <Mail className={styles.inIcon}/>
                        <input onChange={(e)=>{setEmail(e.target.value)}} className={styles.inInput} placeholder="you@example.com"></input>
                    </div>
                    <p>Password</p>
                    <div className={styles.in}>
                        <LockIcon className={styles.inIcon}/>
                        <input onChange={(e)=>{setPassword(e.target.value)}} className={styles.inInput} placeholder="Create a password"></input>
                    </div>
                    <p>Confirm Password</p>
                    <div className={styles.in}>
                        <LockIcon className={styles.inIcon}/>
                        <input onChange={(e)=>{setConfirmPassword(e.target.value)}} className={styles.inInput} placeholder="Re-enter your password"></input>
                    </div>
                </div>
                <Button onClick={send} className={styles.rBtn} text={"Sign Up"}/>
                <div className={styles.rFooter}>
                    <p>Already have an account?</p>
                    <p className={styles.logIn}>Log in</p>
                </div>
            </div>
        </div>
    )
}