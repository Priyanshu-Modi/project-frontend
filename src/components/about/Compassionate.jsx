import Image from "next/image";
import Link from "next/link";
import React from "react";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

const Compassionate = ({ data }) => {
  if (!data) return null;

  const imageUrl = data.image?.url ? `${STRAPI_URL}${data.image.url}` : null;

  return (
    <div className="compassionateSection bg-[var(--primary)]">
      <div className="flex flex-col lg:flex-row gap-8 items-center">
        {/* Left Image */}
        <div className="w-full lg:w-1/2">
          {imageUrl && (
            <Image
              src={imageUrl}
              alt={data.image?.alternativeText || data.title}
              width={800}
              height={600}
              className="h-[400px] lg:h-[580px] object-cover w-full"
              unoptimized
            />
          )}
        </div>

        {/* Right Content */}
        <div className="w-full lg:w-1/2 p-[20px] pt-[0px] pb-[30px] lg:p-[30px] flex flex-col items-start">
          {data.title && (
            <h3 className="text-white text-[28px] md:text-[32px] lg:text-[40px] font-semibold">
              {data.title}
            </h3>
          )}

          {data.description && (
            <p className="text-white mt-8 lg:mt-16 mb-8">{data.description}</p>
          )}

          {data.buttonText && data.buttonLink && (
            <Link href={data.buttonLink} className="btn-default2">
              {data.buttonText}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Compassionate;
