import React from "react";

const PageBanner = ({ title, desc }) => {
  return (
    <div
      className="pageBanner bg-cover bg-center bg-no-repeat section-padding min-h-[350px]"
      style={{
        backgroundImage: `url(${"/images/pageBanner.webp"})`,
      }}
    >
      <div className="max-w-[620px] mx-auto bg-[#010A8A70] rounded-[30px] p-[40px] text-center">
        <div className="title text-white text-[30px] md:text-[35px] lg:text-[40px] font-medium">
          {title}
        </div>

        <div className="desc text-white mt-3 tracking-[2px] leading-[1.5em]">
          {desc}
        </div>
      </div>
    </div>
  );
};

export default PageBanner;
