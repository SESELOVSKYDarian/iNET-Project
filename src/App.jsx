import React from "react";
import Navbar from "./components/Navbar/NavbarSection";
import Footer from "./components/Footer/FooterSection";

import HeaderSection from "./components/Header/HeaderSection";
import FeaturesSection from "./components/Features/FeaturesSection";
import PortfolioSection from "./components/Portfolio/PortfolioSection";
import PricingSection from "./components/Pricing/PricingSection";
import TeamSection from "./components/Team/TeamSection";
import ContactSection from "./components/Contact/ContactSection";

import styles from "./Home.module.css";

const App = () => {
  return (
    <div className={styles.home}>
      <div className={styles.home1}>
        <header className={styles.header}>
          <Navbar />
          <HeaderSection />
        </header>
        <FeaturesSection />
        <PortfolioSection />
        <TeamSection />
        <PricingSection />
        <ContactSection />
        <Footer />
      </div>
    </div>
  );
};

export default App;
