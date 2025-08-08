import React from "react";
import styles from "./TeamSection.module.css";

const TeamSection = () => {
  return (
    <div id="team" className={styles.meetTheTeam}>
      <div className={styles.frameParent}>
        <div className={styles.developersWrapper}>
          <div className={styles.inetPc}>Developers</div>
        </div>
        <div className={styles.writersDesignersWrapper}>
          <div className={styles.writersDesignersContainer}>
            <p className={styles.improvingTheEconomy}>Writers &</p>
            <p className={styles.improvingTheEconomy}>Designers</p>
          </div>
        </div>
        <div className={styles.computerTechniciansWrapper}>
          <div className={styles.writersDesignersContainer}>
            <p className={styles.improvingTheEconomy}>Computer </p>
            <p className={styles.improvingTheEconomy}>Technicians</p>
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
            <img className={styles.personIcon} alt="" src="/Person.svg" />
          </div>
          <div className={styles.joinTheTeam}>
            <div className={styles.inetPc}>Join the team</div>
            <img className={styles.personIcon} alt="" src="/Person.svg" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamSection;
