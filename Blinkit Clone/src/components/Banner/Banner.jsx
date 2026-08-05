import "./Banner.css";

import PanCorner from "../../assets/photo/pan-corner.webp";
import Pharmacy from "../../assets/photo/pharmacy-WEB.avif";
import PetCare from "../../assets/photo/Pet-Care_WEB.avif";
import BabyCare from "../../assets/photo/babycare-WEB.avif";

function Banner() {
  return (
    <>

      {/* Main Banner */}

      <div className="pan-corner">

        <img
          src={PanCorner}
          alt="Pan Corner"
        />

      </div>

      {/* Three Cards */}

      <div className="banner-card">

        <img src={Pharmacy} alt="Pharmacy" />

        <img src={PetCare} alt="Pet Care" />

        <img src={BabyCare} alt="Baby Care" />

      </div>

    </>
  );
}

export default Banner;