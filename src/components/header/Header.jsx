import React from "react";
import styles from "./Header.module.css";
import Navbar from "./navbar/Navbar";
import RightContent from "../../assets/header-right-content.png";
import Map from "../../assets/map.png";

const Header = () => {
  return (
    <div className={styles.Header}>
      <Navbar />
      <div className={styles.headerContent}>
        <div className={styles.leftContent}>
          <h3 className={styles.infos}>← в каталог</h3>
          <h1 className={styles.title}>
            Дом 100 м<sup>2</sup> под Алуштой <br /> на участке 50 соток
          </h1>
          <div className={styles.priceContent}>
            <div className={styles.price}>
              <h3>100 000 000 ₽</h3>
              <p>Цена объекта</p>
            </div>
            <div className={styles.price}>
              <h3>100 000 000 ₽</h3>
              <p>Цена 1 кв. м.</p>
            </div>
            <div className={styles.price}>
              <h3>100 м2</h3>
              <p>Площадь дома</p>
            </div>
            <div className={styles.price}>
              <h3>50 соток</h3>
              <p>Площадь участка</p>
            </div>
          </div>
          <div className={styles.categories}>
            <div className={styles.category}>Частное домовладение</div>
            <div className={styles.category}>Современная архитектура</div>
            <div className={styles.category}>Живописный вид на море</div>
            <br />
            <div className={styles.category}> Удобный подъезд</div>
            <div className={styles.category}>Готово для проживания</div>
            <div className={styles.category}>Закрытая территория</div>
          </div>
          <div className={styles.contact}>
            <div className={styles.boxMap}>
              <img className={styles.map} src={Map} alt="" />
              <p>Посмотреть на карте</p>
            </div>
            <p>🡣 Подробнее об объекте</p>
          </div>
        </div>
        <div className={styles.rightContent}>
          <img className={styles.img} src={RightContent} alt="" />
           
        </div>
      </div>
    </div>
  );
};

export default Header;
