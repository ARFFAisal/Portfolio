import React from "react";

export default function Education() {
  const educationList = [
    {
      degree: "Bachelor of Science in Computer Science and Engineering (CSE)",
      institution: "United International University",
      year: "2023 - Present",
      details: "Currently studying CSE, focusing on software development and computer science fundamentals."
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Khagrachari Cantonment Public School and College",
      year: "2021",
      details: "Science background with strong focus on mathematics and ICT."
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Dhurung Khulshi Lions High School",
      year: "2019",
      details: "Completed secondary education with a science focus."
    }
  ];

  return (
    <section id="education" className="py-20 bg-gray-200">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-8">Education</h2>
        <div className="space-y-6 max-w-3xl mx-auto">
          {educationList.map((edu) => (
            <div key={edu.degree} className="bg-white shadow-lg rounded-lg p-6">
              <h3 className="text-xl font-semibold">{edu.degree}</h3>
              <p className="text-gray-600">{edu.institution}</p>
              <p className="text-sm text-gray-500">{edu.year}</p>
              <p className="mt-2">{edu.details}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
