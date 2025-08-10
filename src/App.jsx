import React from "react";
import Navbar from "./components/Navbar/NavbarSection";
import Footer from "./components/Footer/FooterSection";

import HeaderSection from "./components/Header/HeaderSection";
import FeaturesSection from "./components/Features/FeaturesSection";
import PortfolioSection from "./components/Portfolio/PortfolioSection";
import PricingSection from "./components/Pricing/PricingSection";
import TeamSection from "./components/Team/TeamSection";
import ContactSection from "./components/Contact/ContactSection";
import { motion } from "framer-motion";

import styles from "./Home.module.css";

const App = () => {
  return (
    <div className={styles.home}>
      <div className={styles.home1}>
        <header className={styles.header}>
          <Navbar />
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.95 }}
            transition={{
              type: "spring",
              stiffness: 60,
              damping: 10,
            }}
          >
            <HeaderSection />
          </motion.div>
        </header>
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <FeaturesSection />
        </motion.div>
        <motion.div
          className={styles.box}
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
          layout
        >
          <PortfolioSection />
        </motion.div>
        <motion.div
          className={styles.box}
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
          layout
        >
          <TeamSection />
        </motion.div>
        <motion.div
          className={styles.box}
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
          layout
        >
          <PricingSection />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <ContactSection />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <Footer />
        </motion.div>
      </div>
    </div>
  );
};

export default App;
