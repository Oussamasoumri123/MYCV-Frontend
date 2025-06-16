import React from "react";
import TextData from "./../../static/fr.json";
import "./LoaderPage.css";

/*
 *
 * @Author Baligh ZOGHLAMI
 */
const LoaderPage = () => {
  return (
    <div className="h-screen w-full flex space-y-10 flex-col items-center justify-center fixed bg-white inset-0 z-50">
      <img
        className="loaderPageAnimation md:w-[300px] w-[150px] relative lg:bottom-14"
        src={TextData.navbar.brand.imageSrc}
        alt={TextData.navbar.brand.imageAlt}
        loading="eager"
      />
    </div>
  );
};

export default LoaderPage;
