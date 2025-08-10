import React from "react";
import styles from "./TeamSection.module.css";
import { User } from "lucide-react";

const TeamSection = () => {
  return (
    <div id="team" className={styles.meetTheTeam}>
      <div className={styles.frameParent}>
        {/* Developers */}
        <div className={styles.circleWrapper}>
          <div className={`${styles.circleBackground} ${styles.developers}`} />
          <div className={styles.overlayText}>Developers</div>
        </div>

        {/* Writers & Designers */}
        <div className={styles.circleWrapper}>
          <div
            className={`${styles.circleBackground} ${styles.writersDesigners}`}
          />
          <div className={styles.overlayText}>
            Writers &<br />
            Designers
          </div>
        </div>

        {/* Computer Technicians */}
        <div className={styles.circleWrapper}>
          <div className={`${styles.circleBackground} ${styles.ct}`} />
          <div className={styles.overlayText}>
            Computer
            <br />
            Technicians
          </div>
        </div>
      </div>

      <div className={styles.text5}>
        <b className={styles.meetTheTeamContainer}>
          <p className={styles.improvingTheEconomy}>Meet the Team</p>
          <p className={styles.improvingTheEconomy}>Behind Your Success</p>
        </b>
        <div className={styles.buttons}>
          <div className={styles.meetTheTeam2}>
            <div className={styles.inetPc}>Meet the team</div>
            <User className={styles.vectorIcon1} strokeWidth={2} />
          </div>
          <div className={styles.joinTheTeam}>
            <div className={styles.inetPc}>Join the team</div>
            <User className={styles.vectorIcon1} strokeWidth={2} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamSection;
