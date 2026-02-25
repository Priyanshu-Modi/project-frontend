import Image from "next/image";
import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

const ServiceList = ({ data }) => {
  if (!data?.singleServiceBox) return null;

  return (
    <div className="serviceList section-padding">
      <div className="max-w-[1200px] mx-auto space-y-20">
        {data.singleServiceBox.map((service) => {
          const imageUrl = service.image?.url
            ? `${STRAPI_URL}${service.image.url}`
            : null;

          return (
            <div
              key={service.id}
              className="flex flex-col lg:flex-row gap-10 items-center"
            >
              {/* Image */}
              <div className="w-full lg:w-1/2">
                {imageUrl && (
                  <Image
                    src={imageUrl}
                    alt={service.image?.alternativeText || service.title}
                    width={500}
                    height={400}
                    className="object-cover"
                    unoptimized
                  />
                )}
              </div>

              {/* Content */}
              <div className="w-full lg:w-1/2">
                <h3 className="text-2xl font-semibold mb-6">{service.title}</h3>

                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {service.descripiton}
                </ReactMarkdown>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ServiceList;
