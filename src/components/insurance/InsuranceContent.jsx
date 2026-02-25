import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Image from "next/image";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

const InsuranceContent = ({ data }) => {
  const imageUrl = data.image?.url ? `${STRAPI_URL}${data.image.url}` : null;
  return (
    <div className="aboutMe section-padding">
      <div className="max-w-[1300px] mx-auto flex flex-col lg:flex-row gap-8 items-center">
        <div className="w-full lg:w-1/2">
          <h2>{data.title}</h2>
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {data.description}
          </ReactMarkdown>
        </div>

        <div className="w-full lg:w-1/2">
          {imageUrl && (
            <Image
              src={imageUrl}
              alt={data.alternativeText}
              width={600}
              height={500}
              className="rounded-[20px] shadow-xl h-[400px] w-full object-cover"
              unoptimized
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default InsuranceContent;
