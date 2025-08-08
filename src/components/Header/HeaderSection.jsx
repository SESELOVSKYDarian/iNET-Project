import React from "react";
import styles from "./HeaderSection.module.css";
import { Telescope } from "lucide-react";

const HeaderSection = () => {
  return (
    <div id="home" className={styles.header}>
      <div className={styles.hero}>
        <img
          className={styles.imagenient1Icon}
          alt="Header"
          src="/assets/headerimage.png"
        />
        <div className={styles.text}>
          <b className={styles.improvingTheEconomyContainer}>
            <p className={styles.improvingTheEconomy}>
              <span className={styles.improving}>Improving</span>
              <span> the economy</span>
            </p>
            <p className={styles.improvingTheEconomy}>
              <span>{`one `}</span>
              <span className={styles.improving}>business</span>
              <span className={styles.atATime}> at a time</span>
            </p>
          </b>
          <div className={styles.inetHelpsYour}>
            iNET helps your business grow, online and offline.
          </div>
          <div className={styles.explore}>
            <a href="#our-work">
              <div className={styles.inetPc}>Explore</div>
              <Telescope className={styles.vectorIcon1} strokeWidth={2} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderSection;
