import React from "react";

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-100">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-8">About Me</h2>
        <p className="text-lg leading-relaxed max-w-3xl mx-auto text-center">
          I'm a passionate frontend developer with a love for crafting clean and responsive designs.
          My journey started with HTML and CSS, and I’ve grown into using modern frameworks like React
          and TailwindCSS. Outside coding, I enjoy photography and cycling.
        </p>
      </div>
    </section>
  );
}
