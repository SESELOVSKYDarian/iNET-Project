import React from "react";
import styles from "./PricingSection.module.css";
import { Quote } from "lucide-react";

const PricingSection = () => {
  return (
    <div id="pricing" className={styles.pricing1}>
      <div className={styles.transparentSolutionsCustomParent}>
        <b className={styles.meetTheTeamContainer}>
          <p className={styles.improvingTheEconomy}>Transparent Solutions, </p>
          <p className={styles.improvingTheEconomy}>Custom Pricing</p>
        </b>
        <div className={styles.requestAFreeQuote}>
          <div className={styles.inetPc}>Request a Free Quote</div>
          <Quote className={styles.vectorIcon1} strokeWidth={2} />
        </div>
      </div>
      <div className={styles.everyBusinessIs}>
        Every business is unique. Our pricing is tailored to your needs —
        whether it’s a custom PC, full website redesign, or a complete marketing
        campaign. Request a free quote and we’ll break it down for you.
      </div>
    </div>
  );
};

export default PricingSection;
