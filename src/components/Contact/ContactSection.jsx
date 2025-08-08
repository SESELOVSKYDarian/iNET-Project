import React from "react";
import styles from "./ContactSection.module.css";

const ContactSection = () => {
  return (
    <div id="contact" className={styles.letsTalk}>
      <b className={styles.features2}>Let’s talk</b>
      <div className={styles.mailUs}>
        <div className={styles.mailParent}>
          <img className={styles.mailIcon} alt="" src="/Mail.svg" />
          <div className={styles.inetPc}>Mail Us</div>
        </div>
        <div className={styles.frameGroup}>
          <div className={styles.frameContainer}>
            <div className={styles.nameParent}>
              <div className={styles.name}>Name</div>
              <div className={styles.nameWrapper}>
                <div className={styles.features}>Name</div>
              </div>
            </div>
            <div className={styles.nameParent}>
              <div className={styles.name}>Business Name (optional)</div>
              <div className={styles.nameWrapper}>
                <div className={styles.features}>Business Name</div>
              </div>
            </div>
          </div>
          <div className={styles.emailParent}>
            <div className={styles.name}>Email</div>
            <div className={styles.nameWrapper}>
              <div className={styles.features}>Email</div>
            </div>
          </div>
          <div className={styles.frameDiv}>
            <div className={styles.nameParent}>
              <div className={styles.name}>Phone</div>
              <div className={styles.nameWrapper}>
                <div className={styles.features}>Phone</div>
              </div>
            </div>
            <div className={styles.nameParent}>
              <div className={styles.name}>Service You’re Interested In</div>
              <div className={styles.dropParent}>
                <img className={styles.dropIcon} alt="" src="/Drop.svg" />
                <div className={styles.features}>Choose</div>
              </div>
            </div>
          </div>
          <div className={styles.emailParent}>
            <div className={styles.name}>Message</div>
            <div className={styles.writeUsWrapper}>
              <div className={styles.features}>Write us!</div>
            </div>
          </div>
          <div className={styles.send}>
            <div className={styles.inetPc}>Send</div>
            <img className={styles.quoteIcon} alt="" src="/Send.svg" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
