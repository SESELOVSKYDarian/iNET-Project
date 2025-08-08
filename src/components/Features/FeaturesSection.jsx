import React from "react";
import styles from "./FeaturesSection.module.css";
import { Monitor, Code, Megaphone, ChevronRight } from "lucide-react";

const FeaturesSection = () => {
  return (
    <div id="features" className={styles.features1}>
      <h3 className={styles.features2}>Features</h3>
      <div className={styles.inetfeatures}>
        <div className={styles.inetfeatures1}>
          <div className={styles.text1}>
            <div className={styles.titleBox}>
              <Monitor size={40} strokeWidth={2} className={styles.icon} />
              <div className={styles.inetPc}>iNET-PC</div>
            </div>
            <div className={styles.inetHelpsYour}>
              iNET builds custom PCs and offers expert IT support for secure,
              reliable tech solutions.
            </div>
          </div>
          <div className={styles.explore2}>
            <div className={styles.seeMore}>See more</div>
            <ChevronRight className={styles.chevronRightIcon} />
          </div>
        </div>

        <div className={styles.inetfeatures1}>
          <div className={styles.text1}>
            <div className={styles.titleBox}>
              <Code size={40} strokeWidth={2} className={styles.icon} />
              <div className={styles.inetPc}>iNET-Web</div>
            </div>
            <div className={styles.inetHelpsYour}>
              iNET builds custom websites that drive traffic, generate leads,
              and rank high with white-hat SEO.
            </div>
          </div>
          <div className={styles.explore2}>
            <div className={styles.seeMore}>See more</div>
            <ChevronRight className={styles.chevronRightIcon} />
          </div>
        </div>

        <div className={styles.inetfeatures1}>
          <div className={styles.text1}>
            <div className={styles.titleBox}>
              <Megaphone size={40} strokeWidth={2} className={styles.icon} />
              <div className={styles.inetPc}>iNET-Marketing</div>
            </div>
            <div className={styles.inetHelpsYour}>
              iNET builds bold, memorable brands with logos, videos, and ads
              people remember.
            </div>
          </div>
          <div className={styles.explore2}>
            <div className={styles.seeMore}>See more</div>
            <ChevronRight className={styles.chevronRightIcon} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturesSection;
