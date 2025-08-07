import React from "react";

const Contact = () => {
  return (
    <section className="p-8 max-w-4xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-4">Contact</h2>
      <p className="text-lg">📧 ayshaps786@gmail.com</p>
      <p className="text-lg">📍 Kochi, India</p>
      <a
        href="/AyshaPS_resume.pdf"
        target="_blank"
        className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Download Resume
      </a>
    </section>
  );
};

export default Contact;
