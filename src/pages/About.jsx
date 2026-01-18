import React from "react";

function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-900 via-gray-900 to-slate-800 text-slate-100 px-6 md:px-10 py-16">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-emerald-300 mb-6">
          About CodeVanta
        </h1>

        <p className="text-slate-300 text-lg leading-relaxed">
          CodeVanta is a modern learning platform designed to help developers
          master <strong>Data Structures, Algorithms, and Generative AI</strong>.
          We focus on real-world problem solving, interview preparation, and
          industry-ready skills.
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Our Mission", desc: "Make quality tech education accessible to everyone." },
            { title: "Our Vision", desc: "Create world-class engineers ready for top companies." },
            { title: "Our Values", desc: "Consistency, clarity, and community-driven growth." },
          ].map((item, i) => (
            <div key={i} className="bg-slate-800/40 p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-emerald-200 mb-2">
                {item.title}
              </h3>
              <p className="text-slate-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;
