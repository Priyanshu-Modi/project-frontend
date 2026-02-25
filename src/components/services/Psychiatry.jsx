import React from "react";

const Psychiatry = () => {
  return (
    <div className="psychiatry-section section-padding flex flex-col gap-15">
      <div className="max-w-[1300px] mx-auto flex flex-col lg:flex-row gap-8 items-center">
        <div className="w-full lg:w-1/2 flex flex-col gap-3">
          <h2>Psychiatry</h2>
          <p>Psychopharmacology & Medication Management</p>
          <p>
            At Satori Behavioral Health, our psychiatrists and psychiatric nurse
            practitioners will help diagnose, treat and manage mental,
            emotional, and behavior disorders.
          </p>
          <p>
            Our psychiatry team will work with your current therapist, whether
            they are an outside provider or a Satori clinician.
          </p>

          <p className="font-bold mb-[10px]">
            Some common conditions our psychiatrists treat are:
          </p>
          <ul className="pl-[40px] list-disc">
            <li>Anxiety</li>
            <li>Depression</li>
            <li>Panic Disorders</li>
            <li>Attention Deficit Disorders</li>
          </ul>
        </div>

        <div className="w-full lg:w-1/2 flex justify-center">
          <img
            src="/images/psychiatry.webp"
            alt=""
            className="w-full h-full object-cover w-[300px] h-[300px] md:w-[350px] md:h-[350px] lg:w-[400px] lg:h-[400px] rounded-full overflow-hidden"
          />
        </div>
      </div>
    </div>
  );
};

export default Psychiatry;
