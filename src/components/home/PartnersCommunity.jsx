import Image from "next/image";
import React from "react";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

const PartnersCommunity = ({ data }) => {
  if (!data) return null;

  const imageUrl = data.image?.url ? `${STRAPI_URL}${data.image.url}` : null;

  return (
    <div className="partnersCommunity-section section-padding">
      <div className="max-w-[1300px] mx-auto flex flex-col-reverse lg:flex-row justify-between gap-8">
        <div className="partnersImage max-w-[100%] lg:max-w-[43%] w-full">
          {imageUrl && (
            <Image
              src={imageUrl}
              alt={data.alternativeText}
              width={600}
              height={500}
              className="rounded-xl h-[600px] object-cover"
              unoptimized
            />
          )}
        </div>
        <div className="partnersContent max-w-[100%] lg:max-w-[50%] w-full">
          <h2>{data.title}</h2>
          <ul className="partnersList">
            {data.partnerList?.map((item) => (
              <li className="partnersListItem mb-[30px]" key={item.id}>
                <h5 className="mb-[15px] font-semibold text-[18px]">
                  <a href={item.link} target="_blank">
                    {item.label}
                  </a>
                </h5>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PartnersCommunity;
