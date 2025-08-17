import React, { useState } from "react";

const projects = [
  {
    name: "Assignment 5 (Frontend)",
    image: "https://i.ibb.co.com/yFs8Cyjt/pexels-fauxels-3183186.jpg",
    live: "https://arffaisal.github.io/assignment--5/",
    github: "https://github.com/arffaisal/assignment--5",
    techStack: ["HTML", "CSS", "JavaScript"],
    description: "A front-end assignment project deployed via GitHub Pages.",
    challenges: "Building responsive UI and using GitHub Pages for deployment.",
    improvements: "Add interactivity and optimize for mobile devices.",
  },
  {
    name: "Full-Stack ARFFAisal",
    image: "https://i.ibb.co.com/HDwvT29X/project-manager-works-updates-tasks-260nw-2508630707.webp",
    live: "https://bucolic-sfogliatella-03ac1a.netlify.app/",
    github: "https://github.com/Programming-Hero-Web-Course4/b11a11-client-side-ARFFAisal",
    techStack: ["React", "Node.js", "MongoDB"],
    description:
      "A comprehensive full-stack application combining React frontend with Node.js backend and MongoDB database.",
    challenges: "Managing full-stack architecture and ensuring seamless data flow.",
    improvements:
      "Adding user authentication and deploying the application to a cloud platform.",
  },
  {
    name: "Friendly Puppy (Third Project)",
    image: "https://i.ibb.co.com/F4pxgcW3/project-plan-program-activity-solution-strategy-concept.jpghttps://via.placeholder.com/400x300?text=Project+Image", // Replace with your actual image URL
    live: "https://67d8274ba6df8d1cfb73890c--friendly-puppy-647cec.netlify.app/",
    github: "", // Add GitHub repo link if available
    techStack: ["Tech1", "Tech2"], // Replace with actual tech stack
    description: "Description of the third project.",
    challenges: "Challenges you faced in this project.",
    improvements: "Planned improvements and future features.",
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-20 bg-gray-100">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-8">Projects</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((proj) => (
            <div
              key={proj.name}
              className="bg-white shadow-lg rounded-lg overflow-hidden flex flex-col"
            >
              <img
                src={proj.image}
                alt={proj.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold">{proj.name}</h3>
                <p className="text-gray-600 flex-grow">{proj.description}</p>
                <div className="mt-4 space-x-4 flex flex-wrap">
                  {proj.live && (
                    <a
                      href={proj.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-300"
                    >
                      Live
                    </a>
                  )}
                  {proj.github && (
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gray-600 text-white px-3 py-1 rounded hover:bg-gray-500"
                    >
                      GitHub
                    </a>
                  )}
                  <button
                    onClick={() => setSelectedProject(proj)}
                    className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-500 ml-2"
                  >
                    View More / Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal for project details */}
      {selectedProject && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white rounded-lg max-w-lg w-full p-6 relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-3 right-3 text-gray-600 hover:text-gray-900 text-2xl font-bold"
              aria-label="Close modal"
            >
              &times;
            </button>
            <h3 className="text-2xl font-bold mb-4">{selectedProject.name}</h3>
            <img
              src={selectedProject.image}
              alt={selectedProject.name}
              className="w-full h-48 object-cover rounded mb-4"
            />
            <p>
              <strong>Technologies Used: </strong>
              {selectedProject.techStack.join(", ")}
            </p>
            <p className="mt-2">
              <strong>Description: </strong> {selectedProject.description}
            </p>
            {selectedProject.live && (
              <p className="mt-2">
                <strong>Live Project: </strong>
                <a
                  href={selectedProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-yellow-500 underline"
                >
                  View Live
                </a>
              </p>
            )}
            {selectedProject.github && (
              <p className="mt-2">
                <strong>GitHub Repository (Client): </strong>
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-yellow-500 underline"
                >
                  View Repo
                </a>
              </p>
            )}
            <p className="mt-2">
              <strong>Challenges Faced: </strong> {selectedProject.challenges}
            </p>
            <p className="mt-2">
              <strong>Potential Improvements: </strong>{" "}
              {selectedProject.improvements}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
