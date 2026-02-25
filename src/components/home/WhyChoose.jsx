import Link from "next/link";
import React from "react";

const WhyChoose = ({ data }) => {
  if (!data) return null;

  return (
    <div className="whyChoose-section section-padding bg-gray-100">
      <div className="max-w-[1300px] mx-auto flex flex-col lg:flex-row gap-8">
        <div className="whychoose-title max-w-[100%] lg:max-w-[50%] lg:sticky top-[20px] max-h-[fit-content]">
          <p className="uppercase text-[14px]">{data.subtitle}</p>
          <h2>{data.title}</h2>
          <Link href="/contact-us" className="btn-default">
            Schedule Appointment
          </Link>
        </div>
        <div className="whyChoose-content flex flex-wrap justify-between gap-5 max-w-[100%] lg:max-w-[50%]">
          {data.whyFeatureCard?.map((item) => (
            <div
              className="chooseCard lg:w-[48%] bg-white p-5 rounded-[10px]"
              key={item.id}
            >
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhyChoose;
