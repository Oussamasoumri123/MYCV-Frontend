import React from 'react';
import { Link } from 'react-router-dom';
/*
@Author: Anas ZAGHOUANI
@Description: About slider of the home page
*/
function About() {
  const aboutData = {
    image: {
      src: './content.jpg',
      alt: 'Image à propos',
      width: 960,
      height: 518,
    },
    titles: {
      mainTitle: 'À propos',
    },
    paragraph:
      " Grâce à une structure organisationnelle bien définie, nous nous efforçons d'optimiser nos processus internes pour assurer une coordination harmonieuse et une prise de décision rapide. Chez Teamwill, l'équipe est au cœur de notre succès, et nous nous engageons à cultiver un environnement qui encourage la croissance personnelle et professionnelle, stimulant ainsi l'innovation continue et la réalisation collective.",
   signature:{
      author:'L\'équipe Teamwill',
   }
  };

  return (
    <div className="bg-white mx-16 lg:mr-0 rounded-lg lg:rounded-r-none lg:my-20 lg:ml-0 lg:border-l-3xl lg:pr-28">
      <div className="mx-auto">
        <div className=" flex flex-col lg:flex-row">
          <div className="lg:w-6/12 [aspect-ratio:1.1] w-full lg:h-[600px] md:mb-0 flex flex-col items-center  bg-cover bg-no-repeat bg-center	 rounded-lg rounded-b-none lg:rounded-r-none lg:rounded-l-none"
            style={{ backgroundImage: `url(${aboutData.image.src})` }}
          >
            
          </div>
          <div className="lg:w-6/12 text-left lg:text-lg flex flex-col lg:gap-8 gap-2 justify-center px-6 pb-6">
            <h1 className="mb-4 font-semibold text-3xl lg:text-4xl">{aboutData.titles.mainTitle}</h1>
            <p className="mb-5">
              {aboutData.paragraph}{' '} <br></br>
              <Link to="/aboutPage" className="text-greenTW font-semibold">
                Lire la suite...
              </Link>
            </p>
            <div className="flex items-center">
              <i className="fa fa-circle pr-3" aria-hidden="true"></i>
              <h5>
                <span
                  className="font-semibold">{aboutData.signature.author}</span> -{" "}
                <span
                  className={`font-${aboutData.signature.fontWeight} `}>{aboutData.titles.mainTitle}</span>
              </h5>
              <i className="fa fa-circle pl-3" aria-hidden="true"></i>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
