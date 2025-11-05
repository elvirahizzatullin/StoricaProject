import styles from './Footer.module.css'
export default function Footer() {
    return(
        <div className={styles.footer}>
            <div className={styles.leftFooter}>
                <p>About Us</p>
                <p>Careers</p>
                <p>Help Center</p>
                <p>Terms</p>
                <p>Privacy</p>
            </div>
            <div className={styles.rightFooter}>
                <p>© 2025 Storica</p>
            </div>
        </div>
    ) 
}