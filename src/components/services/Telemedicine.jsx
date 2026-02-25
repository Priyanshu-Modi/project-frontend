import React from "react";

const Telemedicine = () => {
  return (
    <div className="telemedicine-section section-padding">
      <div className="max-w-[1300px] mx-auto flex flex-col lg:flex-row gap-8 items-center">
        <div className="w-full lg:w-1/2">
          <h2>Telemedicine</h2>
          <p>
            Telemedicine refers to the practice of using telecommunication
            technology to provide medical and healthcare services remotely. This
            innovative approach allows patients to receive medical advice,
            diagnoses, treatment plans, and even prescriptions without the need
            to physically visit a healthcare facility. Telemedicine has become
            increasingly important and widespread, particularly highlighted by
            the global response to the COVID-19 pandemic, which necessitated
            physical distancing measures and prompted a surge in remote
            healthcare services.
          </p>
          <br />
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="adv-1">
              <p className="font-bold mb-[10px]">
                Key Components of Telemedicine
              </p>
              <ul className="pl-[40px] list-disc">
                <li>Video Conferencing</li>
                <li>Convenience</li>
                <li>Efficiency</li>
                <li>Infection Control</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2">
          <img src="/images/aboutMe.png" alt="" />
        </div>
      </div>
    </div>
  );
};

export default Telemedicine;
