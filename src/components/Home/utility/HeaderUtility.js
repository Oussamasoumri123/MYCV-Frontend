import React from 'react';
 /*
@Author: Maryem ZAGHDOUDI
@Description: Header card of the utility page
*/
const HeaderUtility = () => {
  return (
    <div className=" container my-12 mx-auto md:px-6">
      {/* Section: Design Block */}
      <section className="background-radial-gradient mb-12 rounded-lg">
        <style>
          {`
            .background-radial-gradient {
              background-color:hsl(73.85,34.82%,65%);
              background-image: radial-gradient(650px circle at 0% 0%,
                hsl(73.85,34.82%,55%) 15%,
                hsl(73.85,34.82%,56%) 20%,
                hsl(73.85,34.82%,46%) 45%,
                hsl(73.85,34.82%,45%) 60%,
                transparent 100%),
                radial-gradient(1250px circle at 100% 100%,
                  hsl(73.85,34.82%,55%) 15%,
                  hsl(73.85,34.82%,56%) 20%,
                  hsl(73.85,34.82%,46%) 45%,
                  hsl(73.85,34.82%,45%) 60%,
                transparent 100%);
            }
          `}
        </style>
 
        <div className="px-6 py-12 text-center md:px-12 lg:text-left">
          <div className="container mx-auto">
            <div className="grid items-center">
              <div className="mt-10 lg:mt-0">
                <h2 className="mb-10 text-2xl font-bold tracking-tight text-[hsl(218,81%,95%)] md:text-4xl xl:text-6xl">
                Portail de ressources
                </h2>
                <p className="text-lg text-[hsl(218,81%,95%)]">
                Découvrez notre Portail de Ressources, 
              votre point de départ vers l'excellence collective.
              Les liens répertoriés ici sont les clés qui ouvrent les portes de la productivité
              et de la synergie d'équipe. Explorez avec assurance ces ressources stratégiques,
              conçues pour maximiser votre impact et faciliter votre réussite au sein de notre
              environnement collaboratif.
               </p>
              </div>
             
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
 
export default HeaderUtility;