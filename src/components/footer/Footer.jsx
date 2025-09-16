import React from 'react'
import styles from './Footer.module.css'
import Logo from '../../assets/logo.png'
import RightImg from '../../assets/footerHome.png'

const Footer = () => {
    return (
        <div className={styles.Footer}>
            <center>
                <div className={styles.contactFooter}>
                    <h1 className={styles.title}>Запишитесь на экскурсию <br /> по выбранному дому</h1>
                    <input placeholder='+7 (___) __-__-___' type="text" name="" id="" />
                    <button className={styles.buttonZapis}>Записаться</button>
                </div>
            </center>
            <div className={styles.containers}>
                <div className={styles.leftContent}>
                    <img className={styles.logo} src={Logo} alt="" />
                    <p>Агентство <br />
                        недвижимости <br />
                        в Алуште</p>
                </div>
                <div className={styles.centerContent}>
                    <div className={styles.topContent}>
                        <p>+7 (978) 888-1-654</p>
                        <div className={styles.icons}>
                            <i class="fa-brands fa-whatsapp"></i>
                            <i class="fa-solid fa-phone"></i>
                            <i class="fa-brands fa-telegram"></i>
                        </div>
                    </div>
                    <div className={styles.bottomContent}>
                        <p>сайт носит исключительно информационный характер <br /> и ни при каких условиях не является публичной офертой</p>
                    </div>
                </div>
                <div className={styles.rightContent}>
                    <img src={RightImg} alt="" />
                </div>
            </div>
        </div>
    )
}

export default Footer