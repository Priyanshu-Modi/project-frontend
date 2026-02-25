import Hero from "@/components/home/Hero";
import FeatureServices from "@/components/home/FeatureServices";
import WhyChoose from "@/components/home/WhyChoose";
import PartnersCommunity from "@/components/home/PartnersCommunity";
import { fetchHomePage } from "@/lib/strapi";

export default async function HomePage() {
  const page = await fetchHomePage();
  if (!page) return null;

  const componentMap = {
    "sections.hero": Hero,
    "sections.feature-services": FeatureServices,
    "sections.why-choose": WhyChoose,
    "sections.partners-community": PartnersCommunity,
  };

  return (
    <>
      {page.sections?.map((section) => {
        const Component = componentMap[section.__component];
        if (!Component) return null;
        return <Component key={section.id} data={section} />;
      })}
    </>
  );
}
