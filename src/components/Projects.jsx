import React from "react";

const projects = [
  {
    title: "DeFi Lending dApp",
    description: "Decentralized finance app using Solidity, React.js, Ethers.js. Supports ETH deposits and withdrawals via MetaMask.",
    tech: "Solidity, React, Ethers.js",
  },
  {
    title: "Secure File Vault",
    description: "Uses AES encryption and image steganography to hide keys. Includes SHA-256 hashing and logging.",
    tech: "Python, Flask, OpenCV",
  },
  {
    title: "HavenArc",
    description: "Flutter-based society app for booking, SOS alerts, ML-based maintenance, and issue reporting.",
    tech: "Flutter, Firebase, ML, FCM, Node.js",
  },
  {
    title: "Time Zone Buddies",
    description: "Scheduler that respects sleep patterns across time zones and sends email summaries.",
    tech: "Python, Flask, MySQL",
  },
];

const Projects = () => {
  return (
    <section className="p-8 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Projects</h2>
      <div className="grid gap-6">
        {projects.map((proj, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 p-4 rounded shadow">
            <h3 className="text-xl font-semibold">{proj.title}</h3>
            <p className="text-gray-700 dark:text-gray-300">{proj.description}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1"><strong>Tech:</strong> {proj.tech}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
