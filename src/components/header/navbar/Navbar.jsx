import React from "react";
import styles from "./Navbar.module.css";
import Logo from "../../../assets/logo.png";

const Navbar = () => {
  return (
    <div className={styles.Navbar}>
      <div className={styles.leftContent}>
        <i className="fa-solid fa-bars"></i>
        <h2>Menu</h2>
      </div>
      <div className={styles.centerContent}>
        <img className={styles.logo} src={Logo} alt="" />
      </div>
      <div className={styles.rightContent}>
        <i className="fa-solid fa-phone"></i>
        <i className="fa-brands fa-whatsapp"></i>
        <i className="fa-brands fa-telegram"></i>
        <p>+7 (978) 888-1-654</p>
      </div>
    </div>
  );
};

export default Navbar;
