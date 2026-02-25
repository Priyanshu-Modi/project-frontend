import Image from "next/image";
import React from "react";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

const FeatureServices = ({ data }) => {
  if (!data) return null;

  return (
    <div className="featureService-section section-padding text-center">
      <div className="max-w-[1300px] mx-auto">
        <h2>{data.heading}</h2>
        <p className="max-w-[450px] mx-auto">{data.description}</p>

        <div className="featureService-grid flex flex-wrap justify-between mt-[30px] max-w-[100%] lg:max-w-[90%] mx-auto gap-5">
          {data.serviceBox?.map((item) => {
            const imageUrl = item.image?.url
              ? `${STRAPI_URL}${item.image.url}`
              : null;

            return (
              <div className="grid-item lg:w-[250px]" key={item.id}>
                {imageUrl && (
                  <Image
                    src={imageUrl}
                    alt={item.image?.alternativeText || item.title}
                    width={600}
                    height={500}
                    className="min-h-[150px] max-h-[150px] object-contain mx-auto"
                    unoptimized
                  />
                )}
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FeatureServices;
