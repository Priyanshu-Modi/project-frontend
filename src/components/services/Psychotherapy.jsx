import React from "react";

const Psychotherapy = () => {
  return (
    <div className="psychotherapy-section section-padding">
      <div className="max-w-[1300px] mx-auto flex flex-col lg:flex-row gap-8 items-center">
        <div className="w-full lg:w-1/2 flex flex-col gap-3">
          <h2>Psychology & Psychotherapy</h2>
          <p>
            Psychology is the study of the mind and behavior. As we know, the
            mind is highly complex! At Satori Behavioral Health, we have a range
            of approachable experts who conduct therapy.
          </p>

          <p className="font-bold mb-[10px]">
            SATORI's psychology team includes:
          </p>
          <ul className="pl-[40px] list-disc">
            <li>PhDs (doctor of philosophy)</li>
            <li>PsyDs (Doctor of psychology)</li>
            <li>Child & Teen Psychologists</li>
            <li>Neuropsychologist</li>
          </ul>

          <p>
            We believe that a great connection between you and your therapist
            makes for the most successful outcome.
          </p>
        </div>

        <div className="w-full lg:w-1/2 flex justify-center">
          <img src="/images/psychotherapy.png" alt="" className="" />
        </div>
      </div>
    </div>
  );
};

export default Psychotherapy;
