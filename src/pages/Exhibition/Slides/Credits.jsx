import { forwardRef } from "react";
import FullpageSection from "@/components/Fullpage/FullpageSection.jsx";
import { useLanguage } from "@/app/LanguageContext.jsx";
import bg from "@/assets/BG_02.webp";
import "./Credits.css"

const Credits = forwardRef((props, ref) => {
  const { t } = useLanguage();
  return (
    <FullpageSection
      ref={ref}
      backgroundImage={bg}
      gridSize="1"
      className="credits"
      size="big"
    >
        <table>
    <tbody>
      <tr>
        <td className="role"><b>{t("exhibition.artist")}</b></td>
        <td className="name">Bea Brücker</td>
      </tr>
      <tr>
        <td className="role"><b>{t("exhibition.starring")}</b></td>
        <td className="name">Josephine Thiesen</td>
      </tr>
      <tr>
        <td className="role"><b>{t("exhibition.cinematography")}</b></td>
        <td className="name">Leon Daniel</td>
      </tr>
      <tr>
        <td className="role"><b>Animation</b></td>
        <td className="name">Vincent Goos</td>
      </tr>
      <tr>
        <td className="role"><b>{t("exhibition.digital_art")}</b></td>
        <td className="name">Vincent Goos</td>
      </tr>
      <tr>
        <td className="role"><b>{t("exhibition.sound_music")}</b></td>
        <td className="name">Emal Mahdi</td>
      </tr>
      <tr>
        <td className="role"><b>{t("exhibition.photos")}</b></td>
        <td className="name">Sonja Lesinski</td>
      </tr>
      <tr>
        <td className="role"><b>{t("exhibition.website")}</b></td>
        <td className="name">Paul Woerner</td>
      </tr>
    </tbody>
  </table>
    </FullpageSection>
  );
});

export default Credits;