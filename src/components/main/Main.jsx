import React from "react";
import styles from "./Main.module.css";
import TopImg from "../../assets/main-top-img.png";
import BottomImg from "../../assets/main-image-bottom.jpg";
import logoBottom from "../../assets/logoBottom.png";
import DownloadCV from "../../assets/DownloadCV.png";
import Navigation from "../../assets/navigation.png";
import MainPage5 from "../../assets/mainpage-5.png";
import Contact from "./contact/Contact";

const Main = () => {
  return (
    <div className={styles.Main}>
      <h1 className={styles.title}>Фотографии объекта</h1>

      <div className={styles.images}>
        <img src={TopImg} alt="Верхнее фото" />
        <img className={styles.bottomImg} src={BottomImg} alt="Нижнее фото" />
      </div>

      <div className={styles.center}>
        <img className={styles.logoBottom} src={logoBottom} alt="Логотип" />
        <div className={styles.downloadCV}>
          <img src={DownloadCV} alt="Скачать CV" />
        </div>
      </div>

      <div className={styles.page4}>
        <div className={styles.card}>
          <h2 className={styles.titlePage4}>
            Экологичный дом по дизайн-проекту
          </h2>
          <p>
            Строительство и отделка дома осуществлялись по <br />
            дизайн-проекту с сопровождением. Система <br />
            канализации своя, автономная. <br /> <br /> <br />
            По проекту построены локальные очистные сооружения, <br />
            техническая вода выходит в чистом виде на полив <br />
            растительности и обратно возвращается в бачок унитаза, <br />
            что позволяет экономить воду.
          </p>
          <img src={Navigation} alt="" />
        </div>
      </div>
      <div className={styles.mainPage5}>
        <center>
          <img src={MainPage5} alt="" />
        </center>
        <h1 className={styles.titlePage5}>Всё, что нужно знать об этом доме</h1>
        <div className={styles.infosPage5}>
          <p>
            Участок расположен среди виноградников и леса, соседей рядом нет.
          </p>
          <p>
            Массив находится под охраной фирмы «Безопасный город». <br /> Посёлок
            обеспечен своей трансформаторной подстанцией на 400 кВт, подведен <br />
            центральный водопровод плюс дополнительные резервуары с запасом воды <br />
            и каптаж на 120 кубов.
          </p>
        </div>
        <button className={styles.Btnread}>Читать полностью</button>
      </div>
      <Contact />
    </div>
  );
};

export default Main;
