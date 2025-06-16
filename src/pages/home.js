import React, { useRef, useEffect } from 'react';
import { Splide, SplideSlide, SplideTrack } from '@splidejs/react-splide';
import '@splidejs/react-splide/css/core';
import { useSelector } from "react-redux";
import About from './carousel/about.js';
import Director from './carousel/director.js';
import Utility from "./carousel/Utility.js";
import Footer from '../components/Footer.js';
import FooterBase from '../components/FooterBase.jsx';
/*
@Author: Anas ZAGHOUANI
@Description: Carousel of the home page with external library Splide.js 
*/
function Home() {
  const auth = useSelector((state) => state.auth);
  const splideRef = useRef(null);

  const splideOptions = {
    perPage: 1,
    focus: 'center',
    keyboard: 'global',
    pagination: true,
  };

  useEffect(() => {
    const splideInstance = splideRef.current.splide;

    const handleMove = () => {
      const isOnFirstSlide = splideInstance.index === 0;
      const isOnLastSlide = splideInstance.index === splideInstance.length - 1;

      document.querySelector('.splide__arrow--prev').classList.toggle('hidden', isOnFirstSlide);
      document.querySelector('.splide__arrow--next').classList.toggle('hidden', isOnLastSlide);
    };

    // Initial setup
    handleMove();

    // Subscribe to the moved event
    splideInstance.on('moved', handleMove);

    // Unsubscribe from the event when the component unmounts
    return () => {
      splideInstance.off('moved', handleMove);
    };
  }, []);

  return (
    <>

      <div className="relative">
        <Splide options={splideOptions} hasTrack={false} ref={splideRef}>
          <SplideTrack>
            <SplideSlide>
              <Director />
            </SplideSlide>

            {auth.isAuth ? (
              <>
                <SplideSlide>
                  <About />
                </SplideSlide>
                <SplideSlide>
                  <Utility />
                </SplideSlide>
              </>
            ) : null}

          </SplideTrack>
          {auth.isAuth &&
            (<div className="splide__arrows" options={auth.isAuth}>
              <div className={`absolute inset-y-0 left-0 flex items-center`} options={auth.isAuth}>
                <button className="splide__arrow splide__arrow--prev bg-greenTW font-bold py-2 px-4 rounded-full" options={auth.isAuth} >
                  <span className='text-white'>&#9664; {/* Flèche gauche */}</span>
                </button>

              </div>
              <div className={`absolute inset-y-0 right-0 flex items-center`} options={auth.isAuth}>
                <button className="splide__arrow splide__arrow--next bg-greenTW font-bold py-2 px-4 rounded-full" options={auth.isAuth}>
                  <span className='text-white'>&#9654; {/* Flèche droite */}</span>
                </button>
              </div>
            </div>

            )
          }
        </Splide>
      </div>
      <FooterBase />
    </>
  );
}

export default Home;
