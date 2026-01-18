import React from "react";

function Services() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-900 via-gray-900 to-slate-800 text-slate-100 px-6 md:px-10 py-16">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold text-center text-emerald-300 mb-10">
          Our Services
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "DSA Training",
              desc: "Structured problem-solving with live sessions and practice sets.",
            },
            {
              title: "Interview Prep",
              desc: "Company-wise problems, mock interviews, and resume reviews.",
            },
            {
              title: "GenAI Programs",
              desc: "Hands-on learning with LLMs, RAG systems, and AI tools.",
            },
            {
              title: "Live Mentorship",
              desc: "One-on-one guidance from experienced engineers.",
            },
            {
              title: "Analytics Dashboard",
              desc: "Track progress, strengths, and weak areas effectively.",
            },
            {
              title: "Community Access",
              desc: "Lifetime access to peer groups and doubt-solving channels.",
            },
          ].map((service, i) => (
            <div
              key={i}
              className="bg-slate-800/40 p-6 rounded-xl hover:scale-105 transition"
            >
              <h3 className="text-xl font-semibold text-emerald-200 mb-2">
                {service.title}
              </h3>
              <p className="text-slate-300">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Services;
