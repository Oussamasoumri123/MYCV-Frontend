import React from 'react';
/*
@Author: Anas Zaghouani
@Description: Organization section of the about us page
*/
const Organization = () => {
  return (
    <div className=" container my-24 mx-auto md:px-6">
      {/* Section: Design Block */}
      <section className="background-radial-gradient mb-32 rounded-lg">
        <style>
          {`
            .background-radial-gradient {
              background-color:hsl(73.85,34.82%,65%);
              background-image: radial-gradient(650px circle at 0% 0%,
                hsl(73.85,34.82%,55%) 15%,
                hsl(73.85,34.82%,56%) 35%,
                hsl(73.85,34.82%,46%) 50%,
                hsl(73.85,34.82%,45%) 60%,
                transparent 100%),
                radial-gradient(1250px circle at 100% 100%,
                  hsl(73.85,34.82%,55%) 15%,
                  hsl(73.85,34.82%,56%) 35%,
                  hsl(73.85,34.82%,46%) 50%,
                  hsl(73.85,34.82%,45%) 60%,
                transparent 100%);
            }
          `}
        </style>

        <div className="px-6 py-12 text-center md:px-12 lg:text-left">
          <div className="container mx-auto">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div className="mt-12 lg:mt-0">
                <h1 className="mb-12 text-5xl font-bold tracking-tight text-[hsl(218,81%,95%)] md:text-6xl xl:text-7xl">
                  A propos <span className="text-grayTW">Teamwill</span>
                </h1>
                <p className="text-lg text-[hsl(218,81%,95%)]">
                  Fondé en 2004 par des spécialistes des solutions progicielles crédit-bail, Teamwill développe rapidement ses savoir-faire en élargissant l’offre métier et en intégrant de nouveaux outils et progiciels de financement.

                  Depuis, plusieurs acquisitions sont venues renforcer le positionnement du groupe et aujourd’hui Teamwill compte plus de 700 experts répartis dans 10 pays pour accompagner la transformation digitale de ses clients.
                </p>
              </div>
              <div className="mb-12 lg:mb-0">
                <div className="embed-responsive embed-responsive-16by9 relative w-full overflow-hidden rounded-lg shadow-lg"
                  style={{ paddingTop: '56.25%' }}>
                  <iframe className="embed-responsive-item absolute top-0 right-0 bottom-0 left-0 h-full w-full"
                    src="https://www.youtube.com/embed/e8g6djsd_sU"
                    title='tw-video'
                    allowFullScreen="" data-gtm-yt-inspected-2340190_699="true" id="240632615"></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Section: Design Block */}
    </div>
  );
};

export default Organization;
