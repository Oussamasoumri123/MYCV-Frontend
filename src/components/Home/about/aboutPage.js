import React from "react";
import Team from "./team";
import Organization from "./organization";
import Contact from "./contact";
import Footer from "../../Footer";
import FooterBase from "../../FooterBase";
/*
@Author: Anas ZAGHOUANI
@Description: About us page
*/
const AboutUs = () => {
  return (
    <div>
      <Organization />
      <Team />
      <Contact />
      <FooterBase />
    </div>
  );
}
export default AboutUs;