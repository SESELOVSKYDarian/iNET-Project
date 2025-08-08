import React from "react";
import styles from "./FooterSection.module.css";

const FooterSection = () => {
  return (
    <div className={styles.foooter}>
      <img className={styles.foooterChild} alt="" src="/Rectangle 1.png" />
      <div className={styles.quickLinksParent}>
        <b className={styles.quickLinks}>Quick Links</b>
        <div className={styles.homeParent}>
          <div className={styles.getAFree}>Home</div>
          <div className={styles.getAFree}>Features</div>
          <div className={styles.getAFree}>Our Work</div>
          <div className={styles.getAFree}>Join the team</div>
          <div className={styles.getAFree}>Get a Free Quote</div>
        </div>
      </div>
      <div className={styles.whatWeDoParent}>
        <b className={styles.quickLinks}>What We Do</b>
        <div className={styles.homeParent}>
          <div className={styles.getAFree}>Web Design & Development</div>
          <div className={styles.getAFree}>SEO Optimization</div>
          <div className={styles.getAFree}>IT Support & PC Repair</div>
          <div className={styles.getAFree}>Branding & Logo Design</div>
          <div className={styles.getAFree}>Video Production & Radio Ads</div>
        </div>
      </div>
      <div className={styles.contactUsParent}>
        <b className={styles.quickLinks}>Contact Us</b>
        <div className={styles.homeParent}>
          <div className={styles.mapParent}>
            <img className={styles.mapIcon} alt="" src="/Map.svg" />
            <div className={styles.eMorelandBlvd}>
              1430 E. Moreland Blvd, Waukesha, WI
            </div>
          </div>
          <div className={styles.mapParent}>
            <img className={styles.phoneIcon} alt="" src="/Phone.svg" />
            <div className={styles.writersDesignersContainer}>
              (262) 574-9400
            </div>
          </div>
          <div className={styles.mapParent}>
            <img className={styles.phoneIcon} alt="" src="/Mail.svg" />
            <div className={styles.supportinetWebcom}>support@inet-web.com</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterSection;
