import React, { useRef, useState, useEffect } from "react";
import { ReactComponent as FirstIllustrationSVG } from "../../assets/SVGs/illustrations/bannerIllustration1.svg";
import { ReactComponent as SecondIllustrationSVG } from "../../assets/SVGs/illustrations/bannerIllustration2.svg";
import { ReactComponent as ThirdIllustrationSVG } from "../../assets/SVGs/illustrations/bannerIllustration3.svg";
import TextData from "./../../static/fr.json";
import "./SideFormBanner.css";

const SideFormBanner = () => {
  const slider = useRef(null);

  const slides = [
    {
      image: FirstIllustrationSVG,
      message: TextData.main.sign.slides.s1,
    },
    {
      image: SecondIllustrationSVG,
      message: TextData.main.sign.slides.s2,
    },
    {
      image: ThirdIllustrationSVG,
      message: TextData.main.sign.slides.s3,
    },
  ];

  // ??? Current slide index
  const [selectedSlide, setSelectedSlide] = useState(1);

  /*
   * move slide automatically to next slide or to specified slide
   *
   * @param {number} autoMove - if 'null' move to next slide else move to slide with 'index' = 'automove'
   */
  const moveSlide = (autoMove = null) => {
    if (autoMove != null) {
      // ??? move to slide associated with the autoMove index
      setSelectedSlide(autoMove);
      slider.current.scrollLeft =
        (autoMove - 1) * (slider.current.scrollWidth / slides.length);
    } else {
      selectedSlide === slides.length
        ? setSelectedSlide(() => {
            slider.current.scrollLeft = 0;
            return 1;
          })
        : setSelectedSlide(() => {
            slider.current.scrollLeft =
              selectedSlide * (slider.current.scrollWidth / slides.length);
            return selectedSlide + 1;
          });
    }
  };

  // ??? move to next slide automatically every 6000ms
  useEffect(() => {
    const time = setInterval(moveSlide, 6000);
    return () => {
      // ??? clean up interval when component unmount
      clearInterval(time);
    };
    //eslint-disable-next-line
  }, [selectedSlide]);

  return (
    <div className="formRightBanner fixed left-0 top-0 bottom-0 w-1/2 lg:flex flex-col hidden">
      <div ref={slider} className="hideScrollBar slider">
        {slides.map((element, index) => {
          return (
            <div key={index + 1} className="slidElement">
              {<element.image className="imgSlid" />}
              <span className="content">{element.message}</span>
            </div>
          );
        })}
      </div>
      <div className="circles">
        {slides.map((element, index) => {
          return (
            <div
              key={index + 1}
              onClick={() => {
                moveSlide(index + 1);
              }}
              className="circlesElement"
            >
              {selectedSlide === index + 1 && <div></div>}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SideFormBanner;
