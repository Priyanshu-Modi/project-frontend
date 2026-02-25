import AboutMe from "@/components/about/AboutMe";
import Compassionate from "@/components/about/Compassionate";
import MissionApproach from "@/components/about/MissionApproach";
import PageBanner from "@/components/PageBanner";
import { fetchPageBySlug } from "@/lib/strapi";
import React from "react";

const About = async () => {
  const page = await fetchPageBySlug("about-us");

  if (!page) return null;

  return (
    <div className="about main">
      <PageBanner title={page.bannerTitle} desc={page.bannerDescription} />

      {page.sections?.map((section) => {
        switch (section.__component) {
          case "sections.welcome-sec":
            return <AboutMe key={section.id} data={section} />;
          case "sections.compassionate":
            return <Compassionate key={section.id} data={section} />;
          case "sections.mission-approach":
            return <MissionApproach key={section.id} data={section} />;
          default:
            return null;
        }
      })}
   
    </div>
  );
};

export default About;
