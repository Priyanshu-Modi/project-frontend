import PageBanner from "@/components/PageBanner";
import OpeningTitle from "@/components/services/OpeningTitle";
import ServiceList from "@/components/services/ServiceList";
import React from "react";
import { fetchPageBySlug } from "@/lib/strapi";

const Services = async () => {
  const page = await fetchPageBySlug("services");
  if (!page) return null;

  return (
    <div className="services main">
      {/* Dynamic Banner */}
      <PageBanner
        title={page.bannerTitle}
        desc={page.bannerDescription}
      />

      {/* Dynamic Sections */}
      {page.sections?.map((section) => {
        switch (section.__component) {
          case "sections.content-header":
            return <OpeningTitle key={section.id} data={section} />;

          case "sections.service-list":
            return <ServiceList key={section.id} data={section} />;

          default:
            return null;
        }
      })}
    </div>
  );
};

export default Services;