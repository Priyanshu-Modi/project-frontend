import React from "react";

const MissionApproach = () => {
  return (
    <div className="MissionApproach section-padding">
      <div className="max-w-[1300px] mx-auto flex flex-col lg:flex-row gap-8 items-center">
        <div className="w-full lg:w-1/2 w-full ">
          <h2>Our Mission</h2>
          <p>
            To engage our clients in moving towards a more deeply satisfying,
            rewarding, and joyful life, no matter what struggles, challenges, or
            diagnoses they are facing.
          </p>
          <br />
          <h2>Our Approach</h2>
          <p>
            With our years of experience using a broad range of therapeutic
            methods, the skillful professionals at Satori Behavioral Health
            provide customized treatments to each individual client.
          </p>
          <br />
          <p>
            Working collaboratively with you, we offer compassionate and
            effective therapeutic strategies matched to your needs and
            preferences, all in a discrete and confidential environment.
          </p>
        </div>

        <div className="w-full lg:w-1/2 flex justify-center">
          <div className="">
            <img
              src="/images/missionApproach.jpg"
              alt="Mission & Approach"
              className="w-full h-full object-cover w-[300px] h-[300px] md:w-[350px] md:h-[350px] lg:w-[470px] lg:h-[470px] rounded-full overflow-hidden border-8 border-[var(--primary)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionApproach;
