import React from "react";
import styles from "./PortfolioSection.module.css";
import { Telescope } from "lucide-react";

const PortfolioSection = () => {
  return (
    <div id="our-work" className={styles.seeOurWork}>
      <div className={styles.seeOurWorkInActionParent}>
        <b className={styles.seeOurWorkContainer}>
          <p className={styles.improvingTheEconomy}>See Our Work</p>
          <p className={styles.improvingTheEconomy}>In Action</p>
        </b>
        <div className={styles.weveHelpedDentists}>
          We’ve helped dentists, restaurants, retailers, manufacturers, and
          service providers grow their traffic, leads, and revenue.
        </div>
      </div>
      <div className={styles.textParent}>
        <div className={styles.mailParent}>
          <div className={styles.exploreClientStories}>
            <Telescope
              className={styles.vectorIcon1}
              size={40}
              strokeWidth={2}
            />
            <p>Explore client stories</p>
          </div>
        </div>
        <div className={styles.logos}>
          <div className={styles.ietilelogo1Parent}>
            <img
              id="BCTileLogo"
              className={styles.ietilelogo1Icon}
              alt="BCTileLogo"
              src="/assets/logos-web-design/BCTileLogo.png"
            />
            <img
              className={styles.ietilelogo1Icon}
              alt="RAMTileLogo"
              src="/assets/logos-web-design/RAMTileLogo.png"
            />
            <img
              className={styles.ietilelogo1Icon}
              alt="FFLogo-Tile"
              src="/assets/logos-web-design/FFLogo-Tile.png"
            />
            <img
              className={styles.ietilelogo1Icon}
              alt="weldersLogotile"
              src="/assets/logos-web-design/weldersLogotile.png"
            />
            <img
              className={styles.ietilelogo1Icon}
              alt="WVTileLogo"
              src="/assets/logos-web-design/WVTileLogo.png"
            />
          </div>
          <div className={styles.wsctilelogo1Parent}>
            <img
              className={styles.wsctilelogo1Icon}
              alt="WSCTileLogo"
              src="/assets/logos-web-design/WSCTileLogo.png"
            />
            <img
              className={styles.orangeshoetilelogo1Icon}
              alt="OrangeShoeTileLogo"
              src="/assets/logos-web-design/OrangeShoeTileLogo.png"
            />
            <img
              className={styles.orangeshoetilelogo1Icon}
              alt="LFTileLogo"
              src="/assets/logos-web-design/LFTileLogo.png"
            />
            <img
              className={styles.wsctilelogo1Icon}
              alt="JosesTileLogo"
              src="/assets/logos-web-design/JosesTileLogo.png"
            />
            <img
              className={styles.orangeshoetilelogo1Icon}
              alt="CGTileLogo"
              src="/assets/logos-web-design/CGTileLogo.png"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioSection;
