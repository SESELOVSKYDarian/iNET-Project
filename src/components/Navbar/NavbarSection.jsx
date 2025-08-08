import React from "react";
import styles from "./NavbarSection.module.css";
import { ArrowRight } from "lucide-react";

const NavbarSection = () => {
  return (
    <div className={styles.navbar}>
      <a href="#home">
        <img
          className={styles.navbarChild}
          alt="iNET Logo"
          src="/iNetContentLogo.png"
        />
      </a>
      <div className={styles.featuresParent}>
        <div className={styles.features}>
          <a href="#features">Features</a>
        </div>
        <div className={styles.features}>
          <a href="#our-work">Our Work</a>
        </div>
        <div className={styles.features}>
          <a href="#team">Team</a>
        </div>
        <div className={styles.features}>
          <a href="#pricing">Pricing</a>
        </div>
        <div className={styles.features}>
          <a href="#contact">Contact</a>
        </div>
      </div>
      <ArrowRight className={styles.vectorIcon} />
    </div>
  );
};

export default NavbarSection;
