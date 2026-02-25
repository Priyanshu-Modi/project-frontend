import React from "react";

const OpeningTitle = ({ data }) => {
  return (
    <div className="max-w-[900px] mx-auto section-padding text-center">
      <h2>{data.title}</h2>
      <p>{data.description}</p>
    </div>
  );
};

export default OpeningTitle;
