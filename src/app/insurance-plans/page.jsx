import InsuranceContent from "@/components/insurance/InsuranceContent";
import PageBanner from "@/components/PageBanner";
import { fetchPageBySlug } from "@/lib/strapi";

/* SEO */
export async function generateMetadata() {
  const page = await fetchPageBySlug("insurance-plans");
  if (!page) return null;

  const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

  const ogImageUrl = page.seo?.ogImage?.url
    ? `${STRAPI_URL}${page.seo.ogImage.url}`
    : undefined;

  return {
    title: page.seo?.metaTitle || page.title,
    description: page.seo?.metaDescription || page.bannerDescription,
    keywords: page.seo?.keywords,

    openGraph: {
      title: page.seo?.metaTitle || page.title,
      description: page.seo?.metaDescription,
      images: ogImageUrl ? [{ url: ogImageUrl }] : [],
    },

    alternates: {
      canonical: page.seo?.canonicalURL,
    },
  };
}

const Insurance = async () => {
  const page = await fetchPageBySlug("insurance-plans");
  if (!page) return null;

  return (
    <div className="insurance main">
      <PageBanner title={page.bannerTitle} desc={page.bannerDescription} />

      {page.sections?.map((section) => {
        switch (section.__component) {
          case "sections.insurance-content":
            return <InsuranceContent key={section.id} data={section} />;
          default:
            return null;
        }
      })}
    </div>
  );
};

export default Insurance;
