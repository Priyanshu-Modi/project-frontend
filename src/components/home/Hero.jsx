import Image from "next/image";
import Link from "next/link";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

const Hero = ({ data }) => {
  if (!data) return null;

  const imageUrl = data.heroImage?.url
    ? `${STRAPI_URL}${data.heroImage.url}`
    : null;



  return (
    <section className="bg-gray-100 px-[16px] lg:px-[30px]">
      <div className="max-w-[1300px] mx-auto flex flex-col lg:flex-row items-center gap-8">
        {/* Content */}
        <div className="w-full lg:w-1/2">
          <h1 className="text-[28px] sm:text-[34px] lg:text-[45px] font-semibold text-[var(--primary)]">
            {data.heading}
          </h1>

          <p className="mt-[30px] mb-[20px] lg:mt-[70px] lg:mb-[30px]">
            {data.description}
          </p>

          <Link href={data.cta.href} className="btn-default">
            {data.cta.label}
          </Link>
        </div>

        {/* Image */}
        <div className="w-full lg:w-1/2">
          {imageUrl && (
            <Image
              src={imageUrl}
              alt={data.alternativeText}
              width={600}
              height={500}
              className="w-full h-[320px] sm:h-[400px] lg:h-[500px] object-cover"
              unoptimized
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
