import React from "react";

export default function Skills() {
  const skills = [
    { category: "Frontend", list: ["HTML", "CSS", "JavaScript", "React", "TailwindCSS"] },
    { category: "Backend", list: ["Node.js", "Express"] },
    { category: "Tools", list: ["Git", "GitHub", "VS Code", "Figma"] }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-200">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-8">Skills</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <div key={skill.category} className="bg-white shadow-lg rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-4">{skill.category}</h3>
              <ul className="space-y-2">
                {skill.list.map((item) => (
                  <li key={item} className="bg-gray-100 p-2 rounded">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
