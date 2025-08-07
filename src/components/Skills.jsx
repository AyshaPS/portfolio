import React from "react";

const Skills = () => {
  return (
    <section className="p-8 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-4">Skills</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-lg">
        <div><strong>Languages:</strong> C, Java, Python, Dart</div>
        <div><strong>Web & App:</strong> React, Flutter, Firebase, Node.js</div>
        <div><strong>Databases:</strong> MongoDB, MySQL, PostgreSQL</div>
        <div><strong>Tools:</strong> Git, GitHub, VS Code</div>
        <div><strong>Interests:</strong> Web Development, App Development, ML, Steganography</div>
        <div><strong>Soft Skills:</strong> Leadership, Communication, Teamwork</div>
      </div>
    </section>
  );
};

export default Skills;
