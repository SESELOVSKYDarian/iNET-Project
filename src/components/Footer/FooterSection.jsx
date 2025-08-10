import React from "react";
import styles from "./FooterSection.module.css";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";

const FooterSection = () => {
  return (
    <footer className={styles.footer}>
      <img className={styles.logo} alt="iNET logo" src="/iNET.svg" />
      <div className={styles.allSections}>
        <div className={styles.section}>
          <b className={styles.title}>Quick Links</b>
          <div className={styles.linkList}>
            <a href="#home">Home</a>
            <a href="#features">Features</a>
            <a href="#our-work">Our Work</a>
            <a href="#team">Join the Team</a>
            <a href="#pricing">Get a Free Quote</a>
          </div>
        </div>

        <div className={styles.section}>
          <b className={styles.title}>What We Do</b>
          <div className={styles.linkList}>
            <div>Web Design & Development</div>
            <div>SEO Optimization</div>
            <div>IT Support & PC Repair</div>
            <div>Branding & Logo Design</div>
            <div>Video Production & Radio Ads</div>
          </div>
        </div>

        <div className={styles.section}>
          <b className={styles.title}>Contact Us</b>
          <div className={styles.contactInfo}>
            <div className={styles.contactItem}>
              <MapPin size={18} />
              <span>1430 E. Moreland Blvd, Waukesha, WI</span>
            </div>
            <div className={styles.contactItem}>
              <Phone size={18} />
              <span>(262) 574-9400</span>
            </div>
            <div className={styles.contactItem}>
              <Mail size={18} />
              <span>support@inet-web.com</span>
            </div>
          </div>

          {/* Redes Sociales */}
          <div className={styles.socialIcons}>
            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Youtube size={30} strokeWidth={1.5} />
            </a>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Facebook size={30} strokeWidth={1.5} />
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram size={30} strokeWidth={1.5} />
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={30} strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>

      <div className={styles.copyright}>
        © {new Date().getFullYear()}{" "}
        <a
          href="https://dardansoft.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          dardansoft
        </a>
        . All rights reserved.
      </div>
    </footer>
  );
};

export default FooterSection;
