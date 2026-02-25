import Image from "next/image";
import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

const AboutMe = ({ data }) => {
  if (!data) return null;

  const imageUrl = data.image?.url ? `${STRAPI_URL}${data.image.url}` : null;

  return (
    <div className="aboutMe section-padding">
      <div className="max-w-[1300px] mx-auto flex flex-col lg:flex-row gap-8 items-center">
        <div className="w-full lg:w-1/2">
          <p className="uppercase text-[14px]">{data.subtitle}</p>
          <h2>{data.title}</h2>

          {/* <p>{data.description}</p> */}

          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {data.description3}
          </ReactMarkdown>
        </div>

        <div className="w-full lg:w-1/2">
          {imageUrl && (
            <Image
              src={imageUrl}
              alt={data.alternativeText}
              width={600}
              height={500}
              // className="w-full h-[320px] sm:h-[400px] lg:h-[500px] object-cover"
              unoptimized
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
