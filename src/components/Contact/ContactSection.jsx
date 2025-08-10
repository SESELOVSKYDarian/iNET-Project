import React from "react";
import styles from "./ContactSection.module.css";
import { Mail, ChevronDown, Send } from "lucide-react";

const ContactSection = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would handle form submission (e.g., send to backend or API)
    console.log("Form submitted");
  };

  return (
    <div id="contact" className={styles.letsTalk}>
      <b className={styles.features2}>Let’s talk</b>
      <div className={styles.mailUs}>
        <div className={styles.mailParent}>
          <Mail className={styles.mailIcon} strokeWidth={3} size={35} />
          <div className={styles.inetPc}>Mail Us</div>
        </div>
        <form onSubmit={handleSubmit} className={styles.frameGroup}>
          <div className={styles.frameContainer}>
            <div className={styles.nameParent}>
              <label className={styles.name} htmlFor="name">
                Name
              </label>
              <div className={styles.nameWrapper}>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className={styles.features}
                  placeholder="Name"
                />
              </div>
            </div>
            <div className={styles.nameParent}>
              <label className={styles.name} htmlFor="businessName">
                Business Name (optional)
              </label>
              <div className={styles.nameWrapper}>
                <input
                  type="text"
                  id="businessName"
                  name="businessName"
                  className={styles.features}
                  placeholder="Business Name"
                />
              </div>
            </div>
          </div>

          <div className={styles.emailParent}>
            <label className={styles.name} htmlFor="email">
              Email
            </label>
            <div className={styles.nameWrapper}>
              <input
                type="email"
                id="email"
                name="email"
                className={styles.features}
                placeholder="Email"
              />
            </div>
          </div>

          <div className={styles.frameDiv}>
            <div className={styles.nameParent}>
              <label className={styles.name} htmlFor="phone">
                Phone
              </label>
              <div className={styles.nameWrapper}>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className={styles.features}
                  placeholder="Phone"
                />
              </div>
            </div>
            <div className={styles.nameParent}>
              <label className={styles.name} htmlFor="service">
                Service You’re Interested In
              </label>
              <div className={styles.dropParent}>
                <select
                  id="service"
                  name="service"
                  className={styles.features}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Choose
                  </option>
                  <option value="web">Web Development</option>
                  <option value="design">Design</option>
                  <option value="marketing">Marketing</option>
                </select>
                <ChevronDown className={styles.dropIcon} strokeWidth={2} />
              </div>
            </div>
          </div>

          <div className={styles.emailParent}>
            <label className={styles.name} htmlFor="message">
              Message
            </label>
            <div className={styles.writeUsWrapper}>
              <textarea
                id="message"
                name="message"
                className={styles.features}
                placeholder="Write us!"
                rows={5}
              />
            </div>
          </div>

          <button type="submit" className={styles.send}>
            <div className={styles.inetPc}>Send</div>
            <Send className={styles.quoteIcon} strokeWidth={2} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactSection;
