import React from "react";

const MedicationManagement = () => {
  return (
    <div className="medicManage-section section-padding flex flex-col gap-15">
      <div className="max-w-[1300px] mx-auto flex flex-col lg:flex-row gap-8 items-center">
        <div className="w-full lg:w-1/2 flex flex-col gap-3">
          <h2>Medication Management</h2>
          <p>
            For medication management, we begin with a comprehensive evaluation
            by either a psychiatrist or psychiatric nurse practitioner. We have
            expertise and experience in prescribing the full range of
            psychiatric medications.
          </p>
          <p>
            We know that taking a medication is a very personal choice. While we
            offer recommendations, our style is to collaborate with patients to
            ensure they are well-informed on effects and side-effects. Whatever
            you decide, we're here to work with you through the process.
          </p>
          <p>
            Our psychiatry team will work with your current therapist, whether
            they are an outside provider or a Satori clinician.
          </p>
        </div>

        <div className="w-full lg:w-1/2 flex justify-center">
          <img
            src="/images/medicManage.png"
            alt=""
            className="w-full h-full object-cover w-[300px] h-[300px] md:w-[350px] md:h-[350px] lg:w-[400px] lg:h-[400px] rounded-full overflow-hidden"
          />
        </div>
      </div>
    </div>
  );
};

export default MedicationManagement;
