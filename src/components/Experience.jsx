import React from "react";

export default function Experience() {
  const experiences = [
    {
      role: "Frontend Developer Intern",
      company: "Tech Solutions Ltd",
      year: "Jan 2024 - Present",
      details: "Worked on developing responsive web applications using React and TailwindCSS."
    },
    {
      role: "Freelance Web Developer",
      company: "Self-employed",
      year: "2022 - 2023",
      details: "Designed and built websites for small businesses and personal brands."
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-100">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-8">Experience</h2>
        <div className="space-y-6 max-w-3xl mx-auto">
          {experiences.map((exp) => (
            <div key={exp.role} className="bg-white shadow-lg rounded-lg p-6">
              <h3 className="text-xl font-semibold">{exp.role}</h3>
              <p className="text-gray-600">{exp.company}</p>
              <p className="text-sm text-gray-500">{exp.year}</p>
              <p className="mt-2">{exp.details}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
