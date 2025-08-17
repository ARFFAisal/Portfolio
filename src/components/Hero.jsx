import React from "react";

export default function Hero() {
  return (
    <section className="min-h-screen bg-gray-900 text-gray-200 flex flex-col md:flex-row items-center justify-between px-12 py-24">
      {/* Left Text Section */}
      <div className="md:w-1/3 space-y-6">
        <h1 className="text-4xl font-extrabold text-yellow-400 leading-tight">
          Rafi Faisal <br /> is Right Here!
        </h1>
        <p className="text-gray-400">
          Crafting sleek, efficient, and responsive web applications with clean code and modern technologies.
        </p>
        <div className="flex space-x-6">
  <button className="bg-yellow-400 text-gray-900 px-6 py-2 rounded font-semibold hover:bg-yellow-300 transition">
    CHAT WITH ME
  </button>
  
  <button className="text-gray-400 flex items-center space-x-1 hover:text-yellow-400 transition">
    <span>START A PROJECT</span>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  </button>
  
  <a
    href="/path-to-your-resume.pdf" // <-- Replace this with your actual resume link
    target="_blank"
    rel="noopener noreferrer"
    className="bg-transparent border-2 border-yellow-400 text-yellow-400 px-6 py-2 rounded font-semibold hover:bg-yellow-400 hover:text-gray-900 transition"
  >
    RESUME
  </a>
</div>

        <div className="flex space-x-8 mt-8">
          <div>
            <p className="text-yellow-400 font-bold text-2xl">98%</p>
            <p className="text-gray-400 text-sm">Client Satisfaction</p>
          </div>
          <div>
            <p className="text-yellow-400 font-bold text-2xl">50+</p>
            <p className="text-gray-400 text-sm">Web Projects Delivered</p>
          </div>
        </div>
        
      </div>

      {/* Center Image */}
      <div className="md:w-1/3 flex justify-center my-12 md:my-0">
        <img
          src="https://i.ibb.co/9H3xwzMb/portfolio.jpg" // Replace with your actual image link
          alt="Rafi Faisal"
          className="w-64 h-64 rounded-lg shadow-xl object-cover"
        />
      </div>

      {/* Right Services Section */}
      <div className="md:w-1/3 space-y-8 text-sm">
        <div className="flex items-start space-x-4">
          <svg
            className="w-6 h-6 text-yellow-400"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 8l4 4-4 4" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 12h8" />
          </svg>
          <div>
            <h3 className="text-yellow-400 font-semibold uppercase tracking-wide">Frontend Development</h3>
            <p>Building responsive and dynamic user interfaces with React, Tailwind CSS, and modern JavaScript.</p>
          </div>
        </div>

        <div className="flex items-start space-x-4">
          <svg
            className="w-6 h-6 text-yellow-400"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          <div>
            <h3 className="text-yellow-400 font-semibold uppercase tracking-wide">Backend Development</h3>
            <p>Creating scalable and secure server-side applications using Node.js, Express, and databases.</p>
          </div>
        </div>

        <div className="flex items-start space-x-4">
          <svg
            className="w-6 h-6 text-yellow-400"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          <div>
            <h3 className="text-yellow-400 font-semibold uppercase tracking-wide">UI/UX Design</h3>
            <p>Designing user-friendly interfaces and experiences that engage users and drive conversions.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
