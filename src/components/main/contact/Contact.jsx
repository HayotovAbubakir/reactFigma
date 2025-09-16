import React from 'react'
import styles from './Contact.module.css'
import Mapcontact from '../../../assets/mapContact.png'
import Clouds from '../../../assets/clouds.png'

const Contact = () => {
    return (
        <div>
            <center>
                <div className={styles.contact}>
                    <div className={styles.containers}>
                        <div className={styles.leftContent}>
                            <h1 className={styles.infosContact}>Этот объект можно <br /> оформить в ипотеку</h1>
                            <div className={styles.containeres}>
                                <div className={styles.container}>Стандартная ипотека</div>
                                <div className={styles.container}>Военная ипотека</div>
                                <div className={styles.container}>Материнский капитал</div>
                            </div>
                            <h2 className={styles.infosContact}>Сопровождаем сделку на всех этапах</h2>
                            <p className={styles.infosContact}>
                                Если вам одобрили ипотеку, мы подготовим <br />
                                все нужные документы для банка, поможем <br />
                                c заключением сделки и безопасным <br />
                                оформлением имущества на вас
                            </p>
                        </div>
                        <div className={styles.rightContent}>
                            <h3>Запишитесь на консультацию <br /> по сделке c ипотекой</h3>
                            <input placeholder='+7 (___) __-__-___' type="text" name="" id="" />
                            <button>Получить консультацию</button>
                        </div>
                    </div>
                </div>
                <div className={styles.navigateMap}>
                    <h1>Объект находится по адресу</h1>
                    <p>ул. В. Хромых, д. 29, 2 эт, оф. No2</p>
                </div>
            </center>
            <img className={styles.mapBackground} src={Mapcontact} alt="" />
            <img className={styles.clouds} src={Clouds} alt="" />
        </div>
    )
}

export default Contact