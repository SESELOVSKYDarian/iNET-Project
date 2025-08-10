import React from "react";
import styles from "./PortfolioSection.module.css";
import { Telescope } from "lucide-react";

const PortfolioSection = () => {
  return (
    <div id="our-work" className={styles.seeOurWork}>
      <div className={styles.seeOurWorkInActionParent}>
        <b className={styles.seeOurWorkContainer}>
          <p className={styles.improvingTheEconomy}>See Our Work</p>
          <p className={styles.improvingTheEconomy}>In Action</p>
        </b>
        <div className={styles.weveHelpedDentists}>
          We’ve helped dentists, restaurants, retailers, manufacturers, and
          service providers grow their traffic, leads, and revenue.
        </div>
      </div>

      <div className={styles.textParent}>
        <div className={styles.mailParent}>
          <div className={styles.exploreClientStories}>
            <Telescope
              className={styles.vectorIcon1}
              size={40}
              strokeWidth={2}
            />
            <p>Explore client stories</p>
          </div>
        </div>

        <div className={styles.logos}>
          <div className={styles.ietilelogo1Parent}>
            {/* Ejemplo 1 */}
            <div className={styles.logoWrapper}>
              <img
                className={styles.ietilelogo1Icon}
                alt="BCTileLogo"
                src="/assets/logos-web-design/BCTileLogo.png"
              />
              <div className={styles.previewBox}>
                <img
                  src="assets/previews/BCTilePreview.png"
                  alt="Preview BCTile"
                />
              </div>
            </div>

            {/* Ejemplo 2 */}
            <div className={styles.logoWrapper}>
              <img
                className={styles.ietilelogo1Icon}
                alt="RAMTileLogo"
                src="/assets/logos-web-design/RAMTileLogo.png"
              />
              <div className={styles.previewBox}>
                <img
                  src="assets/previews/RAMTilePreview.png"
                  alt="Preview RAMTile"
                />
              </div>
            </div>

            {/* Ejemplo 3 */}
            <div className={styles.logoWrapper}>
              <img
                className={styles.ietilelogo1Icon}
                alt="FFLogo-Tile"
                src="/assets/logos-web-design/FFLogo-Tile.png"
              />
              <div className={styles.previewBox}>
                <img
                  src="assets/previews/FFLogoPreview.png"
                  alt="Preview FFLogo"
                />
              </div>
            </div>

            {/* Ejemplo 4 */}
            <div className={styles.logoWrapper}>
              <img
                className={styles.ietilelogo1Icon}
                alt="weldersLogotile"
                src="/assets/logos-web-design/weldersLogotile.png"
              />
              <div className={styles.previewBox}>
                <img
                  src="assets/previews/WeldersPreview.png"
                  alt="Preview Welders"
                />
              </div>
            </div>

            {/* Ejemplo 5 */}
            <div className={styles.logoWrapper}>
              <img
                className={styles.ietilelogo1Icon}
                alt="WVTileLogo"
                src="/assets/logos-web-design/WVTileLogo.png"
              />
              <div className={styles.previewBox}>
                <img
                  src="/assets/previews/WVTilePreview.png"
                  alt="Preview WVTile"
                />
              </div>
            </div>
          </div>

          <div className={styles.wsctilelogo1Parent}>
            {/* Ejemplo 6 */}
            <div className={styles.logoWrapper}>
              <img
                className={styles.wsctilelogo1Icon}
                alt="WSCTileLogo"
                src="/assets/logos-web-design/WSCTileLogo.png"
              />
              <div className={styles.previewBox}>
                <img
                  src="assets/previews/WSCTilePreview.png"
                  alt="Preview WSCTile"
                />
              </div>
            </div>

            {/* Ejemplo 7 */}
            <div className={styles.logoWrapper}>
              <img
                className={styles.orangeshoetilelogo1Icon}
                alt="OrangeShoeTileLogo"
                src="/assets/logos-web-design/OrangeShoeTileLogo.png"
              />
              <div className={styles.previewBox}>
                <img
                  src="assets/previews/OrangeShoePreview.png"
                  alt="Preview OrangeShoe"
                />
              </div>
            </div>

            {/* Ejemplo 8 */}
            <div className={styles.logoWrapper}>
              <img
                className={styles.orangeshoetilelogo1Icon}
                alt="LFTileLogo"
                src="/assets/logos-web-design/LFTileLogo.png"
              />
              <div className={styles.previewBox}>
                <img src="assets/previews/LFTilePreview.png" alt="Preview LF" />
              </div>
            </div>

            {/* Ejemplo 9 */}
            <div className={styles.logoWrapper}>
              <img
                className={styles.wsctilelogo1Icon}
                alt="JosesTileLogo"
                src="/assets/logos-web-design/JosesTileLogo.png"
              />
              <div className={styles.previewBox}>
                <img
                  src="assets/previews/JosesPreview.png"
                  alt="Preview Joses"
                />
              </div>
            </div>

            {/* Ejemplo 10 */}
            <div className={styles.logoWrapper}>
              <img
                className={styles.orangeshoetilelogo1Icon}
                alt="CGTileLogo"
                src="/assets/logos-web-design/CGTileLogo.png"
              />
              <div className={styles.previewBox}>
                <img
                  src="assets/previews/CGTilePreview.png"
                  alt="Preview CGTile"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioSection;
