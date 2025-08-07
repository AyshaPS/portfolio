import React from "react";

const Experience = () => {
  return (
    <section className="p-8 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-4">Experience</h2>
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-semibold">Android App Dev Intern – MITS</h3>
          <p className="text-gray-600 dark:text-gray-300">June 2025 – Kochi</p>
          <ul className="list-disc ml-5">
            <li>Built Flutter apps with responsive UI and booking features</li>
            <li>Integrated local DB and applied functional programming in Java</li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-semibold">AI Intern – IBM SkillsBuild</h3>
          <p className="text-gray-600 dark:text-gray-300">Jul–Aug 2024 – Remote</p>
          <ul className="list-disc ml-5">
            <li>Built EcoBuddy chatbot with IBM Watson Studio</li>
            <li>Worked on responsible AI, real-time data integration</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Experience;
