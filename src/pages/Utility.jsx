import React from "react";
import everwin from "../assets/everwin.png";
import magharibia from "../assets/magharibia.png";
import UtilityCard from "../components/Home/UtilityCard";
import tw_academy from "../assets/tw_academy.png";
import tw from "../assets/tw.jpg";
import tw_boost from "../assets/tw_boost.png";
import HeaderUtility from "../components/Home/utility/HeaderUtility";
import sesame from "../assets/sesame.png";
import Footer from "../components/Footer";
import FooterBase from "../components/FooterBase";
/*
@Author: Maryem ZAGHDOUDI
@Description: Data mapping for the utility page
*/
const content = [
  {
    title: "Everwin",
    tag: "RH",
    url: "https://sx018.sxondemand.fr/sx18/xLogin",
    src: everwin,
    description:
      " La saisie des comptes-rendus d'activité (CRAs), des notes de frais et les demandes de congés se font sur l'interface Everwin.",
  },
  {
    title: "Teamwill Academy",
    tag: "Academie",
    description:
      "Explorez notre plateforme pour accéder à une variété de cours et développer vos compétences professionnelles. Profitez d'une expérience d'apprentissage en ligne enrichissante avec Teamwill Academy.",
    url: "https://lms.teamwillgroup.com/",
    src: tw_academy,
  },
  {
    title: "Portail Santé: Assurance Magharibia",
    tag: "Santé",
    description:
      "Site web de notre partenaire Maghrebaya, où tu peux consulter ton annuaire santé et déposer tes bulletins ainsi que suivre tes remboursements. Restez connecté pour gérer facilement votre dossier de santé et bénéficier de nos services en ligne pratiques.",
    url: "https://portail.magassur.com.tn/sante/",
    src: magharibia,
  },
  {
    title: "Site web Teamwill",
    tag: "Général",
    description:
      "Explorez toutes les nouveautés disponibles sur le site web de Teamwill. Restez informés des dernières avancées, fonctionnalités et actualités qui contribuent à renforcer notre engagement envers l'excellence dans les métiers du crédit et du financement.",
    url: "https://www.teamwillgroup.com/",
    src: tw,
  },
  {
    title: "Teamwill Boost",
    tag: "RH",
    description:
      "Une plateforme dédiée aux ressources humaines, conçue pour faciliter efficacement le développement professionnel..",
    url: "https://app.monportailrh.com/idp=teamwillconsulting",
    src: tw_boost,
  },
  {
    title: "Sesame",
    tag: "Academie",
    description:
      "Offrant des formations en sciences appliquées et en management, elle se démarque par des normes académiques strictes et des enseignements dispensés par des professionnels expérimentés. ",
    url: "https://universitesesame.com/",
    src: sesame,
  },
];

const Utility = () => {
  return (
    <div>
      <HeaderUtility />
      <div
        className=" p-8 my- flex flex-col lg:p-6 rounded-r-2xl mr-8 lg-mr-0"
        style={{ backgroundColor: "#f0f0f0" }}
      >
        <h1 className="mb-4 font-semibold text-3xl lg:text-4xl text-start ml-28">
          Découvrir le Portail des ressources
        </h1>
        <div className="flex flex-row">
          <div className="container my-20 mx-auto md:px-6">
            <section className="mb-32 text-center md:text-left">
              {content.map((item, index) => (
                <UtilityCard key={index} item={item} />
              ))}
            </section>
          </div>
        </div>
      </div>
      <FooterBase />
    </div>
  );
};

export default Utility;
