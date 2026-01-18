import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/CodeVanta.png";

function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="font-sans bg-gradient-to-b from-neutral-900 via-gray-900 to-slate-800 text-slate-100 min-h-screen">
      {/* ===== HEADER ===== */}
      <header className="container mx-auto flex items-center justify-between py-6 px-6 md:px-10">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img src={logo} alt="CodeVanta Logo" className="h-10 w-10" />
          <span className="text-xl font-bold tracking-wide">CodeVanta</span>
        </div>

        {/* Navigation / Mobile Toggle */}
        <div className="flex items-center gap-4">
          <nav className="hidden md:flex items-center gap-4">
            <NavLink to="/" className="px-3 py-2 rounded-md hover:bg-slate-800">Home</NavLink>
            <NavLink to="/about" className="px-3 py-2 rounded-md hover:bg-slate-800">About</NavLink>
            <NavLink to="/services" className="px-3 py-2 rounded-md hover:bg-slate-800">Services</NavLink>
            <NavLink to="/contact" className="px-3 py-2 rounded-md hover:bg-slate-800">Contact</NavLink>
            <NavLink to="/signup" className="hidden md:inline-block bg-amber-400 text-slate-900 font-semibold px-4 py-2 rounded-full hover:brightness-105 transition">Sign Up</NavLink>
          </nav>

          <button
            className="md:hidden p-2 rounded-md bg-transparent border border-slate-700"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6 text-emerald-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-slate-800/80 px-6 py-4">
          <nav className="flex flex-col gap-3">
            <NavLink to="/" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-md">Home</NavLink>
            <NavLink to="/about" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-md">About</NavLink>
            <NavLink to="/services" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-md">Services</NavLink>
            <NavLink to="/contact" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-md">Contact</NavLink>
            <NavLink to="/signup" onClick={() => setMenuOpen(false)} className="block bg-amber-400 text-slate-900 font-semibold px-4 py-2 rounded-full text-center hover:brightness-105 transition">Sign Up</NavLink>
          </nav>
        </div>
      )}

      {/* ===== HERO SECTION ===== */}
      <main className="container mx-auto px-6 md:px-10 py-12">
        <section className="flex flex-col-reverse md:flex-row items-center gap-8 md:gap-12">
          {/* Left Text Area */}
          <div className="md:w-1/2 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Build better interfaces. Sharpen your skills.</h1>
            <p className="mt-4 text-slate-300 max-w-xl mx-auto md:mx-0">Practice interactive coding challenges, review company-specific problems, and track progress with meaningful analytics and feedback.</p>

            <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <NavLink to="/signup" className="inline-block bg-amber-400 text-slate-900 font-semibold px-6 py-3 rounded-full hover:brightness-105 transition">Get Started</NavLink>
              <NavLink to="/login" className="inline-block border border-slate-700 px-6 py-3 rounded-full">Log In</NavLink>
            </div>
          </div>

          {/* Right Illustration — code editor mockup */}
          <div className="md:w-1/2 flex justify-center md:justify-end">
            <div className="w-full max-w-sm bg-slate-800 rounded-2xl shadow-2xl p-3 md:p-4 text-slate-100 min-h-[220px] transition-shadow duration-200 hover:shadow-xl hover:ring-2 hover:ring-emerald-400/30 focus-within:ring-2 focus-within:ring-emerald-400/30 flex flex-col">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-3 h-3 bg-red-400 rounded-full" />
                <span className="w-3 h-3 bg-amber-400 rounded-full" />
                <span className="w-3 h-3 bg-emerald-400 rounded-full" />
                <div className="ml-auto flex items-center gap-2">
                  <div className="text-xs text-slate-400">index.jsx</div>
                </div>
              </div>

              <div className="flex-1 bg-slate-900 rounded-lg overflow-hidden flex flex-col">
                <div className="p-3 text-sm leading-6 font-mono flex-1 min-h-0 overflow-y-auto overflow-x-hidden whitespace-pre-wrap break-words text-slate-100">
                  <div><span className="text-emerald-300">import</span> <span className="text-sky-300">React</span> <span className="text-slate-400">from</span> <span className="text-amber-300">'react'</span>;</div>
                  <div className="mt-1"><span className="text-emerald-300">const</span> <span className="text-sky-300">Hello</span> = <span className="text-amber-300">()</span> =&gt; {'{'}</div>
                  <div className="pl-4"><span className="text-emerald-300">return</span> (</div>
                  <div className="pl-8"><span className="text-sky-300">&lt;div</span> <span className="text-amber-200">className=</span><span className="text-amber-300">"text-emerald-200"</span><span className="text-sky-300">&gt;</span><span className="text-emerald-200">Hello, CodeVanta!</span><span className="text-sky-300">&lt;/div&gt;</span></div>
                  <div className="pl-4">);</div>
                  <div>{'}'};</div>
                  <div className="mt-1"><span className="text-emerald-300">export</span> <span className="text-emerald-300">default</span> <span className="text-sky-300">Hello</span>;</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== TRUSTED BY SECTION ===== */}
        <section className="mt-12 bg-slate-800/30 rounded-lg p-8 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-emerald-300 mb-6">Trusted by Engineers at</h2>
          <div className="flex flex-wrap justify-center gap-6 opacity-90 text-sm md:text-lg font-semibold text-slate-300">
            {["Amazon", "Google", "Microsoft", "Netflix", "Meta", "Adobe"].map((c, i) => (
              <span key={i} className="hover:text-amber-300 transition">{c}</span>
            ))}
          </div>
        </section>

        {/* ===== STATS SECTION ===== */}
        <section className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { number: "2000+", label: "Problems" },
            { number: "6M+", label: "Users" },
            { number: "350+", label: "Contests" },
            { number: "98%", label: "Success Rate" },
          ].map((stat, i) => (
            <div key={i} className="bg-slate-800/40 p-6 rounded-xl text-center">
              <h3 className="text-3xl font-extrabold text-emerald-200">{stat.number}</h3>
              <p className="text-slate-300 mt-1">{stat.label}</p>
            </div>
          ))}
        </section>

        {/* ===== FEATURES SECTION ===== */}
        <section className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Interactive Coding", desc: "Solve problems in real-time with code execution and test cases." },
            { title: "Company Questions", desc: "Access curated interview problems from top tech companies." },
            { title: "Analytics Dashboard", desc: "Track your coding progress and improve systematically." },
          ].map((feature, i) => (
            <div key={i} className="bg-slate-800/30 p-6 rounded-xl hover:scale-105 transition">
              <h3 className="text-xl font-semibold text-emerald-200 mb-2">{feature.title}</h3>
              <p className="text-slate-300">{feature.desc}</p>
            </div>
          ))}
        </section>

        {/* ===== CTA SECTION ===== */}
        <section className="mt-12 text-center bg-gradient-to-r from-emerald-700 to-amber-500 p-8 rounded-xl">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-4">Ready to start your coding journey?</h2>
          <NavLink to="/signup" className="inline-block bg-amber-400 text-slate-900 font-semibold px-6 py-3 rounded-full hover:brightness-105 transition">Get Started</NavLink>
        </section>

        {/* ===== CHOOSE YOUR PATH ===== */}
        <section className="mt-12 container mx-auto px-6 md:px-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">Choose Your Path</h2>
            <p className="text-slate-300 max-w-2xl mx-auto">Select the perfect program for your learning journey. All courses include lifetime access, live sessions, and career support.</p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card: Live DSA Mastery */}
            <div className="relative bg-gradient-to-b from-slate-800 to-slate-900 rounded-2xl p-6 shadow-lg border border-slate-700 hover:scale-[1.01] transition-transform duration-200">
              <div className="absolute -left-3 -top-3 bg-amber-400 text-slate-900 px-3 py-1 rounded-lg text-sm font-semibold">Most Popular</div>

              <div className="flex flex-col gap-3">
                <div>
                  <h3 className="text-xl font-semibold text-emerald-200"><span className="mr-2" aria-hidden>🏆</span>Live DSA Mastery</h3>
                  <p className="text-slate-300 mt-1">Master Data Structures &amp; Algorithms with competitive programming</p>
                </div>

                <div className="mt-4 flex flex-col gap-1">
                    <div className="text-3xl font-extrabold text-white">₹ 1,999</div>
                </div>

              </div>

              <ul className="mt-5 grid grid-cols-1 gap-2 text-slate-200">
                <li className="flex items-start gap-3"><svg className="w-4 h-4 text-emerald-300 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg><span><strong>100+</strong> Live DSA Sessions</span></li>
                <li className="flex items-start gap-3"><svg className="w-4 h-4 text-emerald-300 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg><span><strong>500+</strong> Practice Problems</span></li>
                <li className="flex items-start gap-3"><svg className="w-4 h-4 text-emerald-300 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg><span>Competitive Programming Patterns</span></li>
                <li className="flex items-start gap-3"><svg className="w-4 h-4 text-emerald-300 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg><span>Mock Interviews &amp; Doubt Sessions</span></li>
                <li className="flex items-start gap-3"><svg className="w-4 h-4 text-emerald-300 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg><span><strong>LeetCode &amp; Codeforces</strong> Prep</span></li>
                <li className="flex items-start gap-3"><svg className="w-4 h-4 text-emerald-300 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg><span>Lifetime Course Access &amp; Community Support</span></li>
              </ul>

              <div className="mt-6 flex items-center gap-3">
                <NavLink to="/courses/dsa" className="inline-block bg-amber-400 text-slate-900 font-semibold px-5 py-3 rounded-full hover:brightness-105 transition">Enroll Now</NavLink>
              </div>
            </div>

            {/* Card: Live GenAI Deep Dive */}
            <div className="relative bg-gradient-to-b from-slate-800 to-slate-900 rounded-2xl p-6 shadow-lg border border-slate-700 hover:scale-[1.01] transition-transform duration-200 flex flex-col justify-between">
              <div className="absolute -left-3 -top-3 bg-sky-600 text-white px-3 py-1 rounded-lg text-sm font-semibold">New</div>

              <div>
                <h3 className="text-xl font-semibold text-emerald-200"><span className="mr-2" aria-hidden>🤖</span>Live GenAI Deep Dive</h3>
                <p className="text-slate-300 mt-1">Build intelligent systems with Generative AI &amp; LLMs</p>

                <div className="mt-4 text-3xl font-extrabold text-white">₹ 2,999</div>

                <ul className="mt-4 grid gap-2 text-slate-200">
                  <li className="flex items-start gap-3"><svg className="w-4 h-4 text-emerald-300 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg><span><strong>80+</strong> Live GenAI Sessions</span></li>
                  <li className="flex items-start gap-3"><svg className="w-4 h-4 text-emerald-300 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg><span><strong>20+</strong> Real-World Projects</span></li>
                  <li className="flex items-start gap-3"><svg className="w-4 h-4 text-emerald-300 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg><span>RAG, Agents &amp; Tool Building</span></li>
                  <li className="flex items-start gap-3"><svg className="w-4 h-4 text-emerald-300 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg><span>Prompt Engineering Mastery</span></li>
                  <li className="flex items-start gap-3"><svg className="w-4 h-4 text-emerald-300 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg><span>Production AI Systems</span></li>
                  <li className="flex items-start gap-3"><svg className="w-4 h-4 text-emerald-300 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg><span>Lifetime Course Access &amp; Industry Best Practices</span></li>
                </ul>
              </div>
              
              <div className="mt-3 flex items-center gap-3">
                <NavLink to="/courses/genai" className="inline-block bg-amber-400 text-slate-900 font-semibold px-5 py-3 rounded-full hover:brightness-105 transition">Enroll Now</NavLink>
              </div>
            </div>

            {/* Card: Complete STRIKE Bundle */}
            <div className="relative bg-gradient-to-b from-slate-800 to-slate-900 rounded-2xl p-6 shadow-lg border border-slate-700 hover:scale-[1.01] transition-transform duration-200 flex flex-col justify-between">
              <div className="absolute -left-3 -top-3 bg-indigo-600 text-white px-3 py-1 rounded-lg text-sm font-semibold">Bundle</div>

              <div>
                <h3 className="text-xl font-semibold text-emerald-200"><span className="mr-2" aria-hidden>🎁</span>Complete STRIKE Bundle</h3>
                <p className="text-slate-300 mt-1">The ultimate combo: DSA + GenAI mastery</p>

                <div className="mt-4 flex items-baseline gap-3">
                  <div className="text-sm text-slate-400 line-through">₹ 10,999</div>
                  <div className="text-3xl font-extrabold text-white">₹ 4,499</div>
                </div>

                <ul className="mt-4 grid gap-2 text-slate-200">
                  <li className="flex items-start gap-3"><svg className="w-4 h-4 text-emerald-300 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg><span>ALL Live DSA Sessions</span></li>
                  <li className="flex items-start gap-3"><svg className="w-4 h-4 text-emerald-300 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg><span>ALL Live GenAI Sessions</span></li>
                  <li className="flex items-start gap-3"><svg className="w-4 h-4 text-emerald-300 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg><span><strong>180+</strong> Combined Live Classes</span></li>
                  <li className="flex items-start gap-3"><svg className="w-4 h-4 text-emerald-300 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg><span><strong>500+</strong> Practice Problems</span></li>
                  <li className="flex items-start gap-3"><svg className="w-4 h-4 text-emerald-300 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg><span><strong>20+</strong> Capstone Projects</span></li>
                  <li className="flex items-start gap-3"><svg className="w-4 h-4 text-emerald-300 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg><span>Priority Doubt Resolution &amp; 1-on-1 Mentorship</span></li>
                  <li className="flex items-start gap-3"><svg className="w-4 h-4 text-emerald-300 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg><span>Interview Prep &amp; Resume Review</span></li>
                  <li className="flex items-start gap-3"><svg className="w-4 h-4 text-emerald-300 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg><span>Lifetime Access &amp; Exclusive Community</span></li>
                </ul>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <NavLink to="/courses/strike-bundle" className="inline-block bg-amber-400 text-slate-900 font-semibold px-5 py-3 rounded-full hover:brightness-105 transition">Enroll in Combo</NavLink>
              </div>
            </div>
          </div>
        </section>

        {/* ===== FOOTER ===== */}
<footer className="mt-12 text-slate-300">
  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
    
    {/* Logo & Tagline */}
    <div>
      <h2 className="text-2xl font-bold text-white">
        Code<span className="text-emerald-400">Vanta</span>
      </h2>
      <p className="text-sm text-slate-400 mt-2">
        Practice. Solve. Elevate.
      </p>
    </div>

    <nav>
      <h6 className="font-semibold text-emerald-300 mb-2">Services</h6>
      <ul className="space-y-1 text-sm">
        <li>Coding Platform</li>
        <li>DSA Tutorials</li>
        <li>Built-in AI Assistant</li>
      </ul>
    </nav>

    <nav>
      <h6 className="font-semibold text-emerald-300 mb-2">Company</h6>
      <ul className="space-y-1 text-sm">
        <NavLink to="/about" className="block px-3 py-1 rounded-md hover:bg-slate-800">About</NavLink>
        <NavLink to="/services" className="block px-3 py-1 rounded-md hover:bg-slate-800">Services</NavLink>
      </ul>
    </nav>

    <nav>
      <h6 className="font-semibold text-emerald-300 mb-2">Legal</h6>
      <ul className="space-y-1 text-sm">
        <li>Terms of Use</li>
        <li>Privacy Policy</li>
      </ul>
    </nav>
  </div>

  <div className="mt-6 border-t border-slate-800 pt-4 flex flex-col sm:flex-row justify-between items-center text-sm text-slate-400">
    <span>© 2025 CodeVanta. All rights reserved.</span>
    <div className="flex gap-4 mt-3 sm:mt-0">
      <a href="#" className="hover:text-emerald-300">Privacy Policy</a>
      <a href="#" className="hover:text-emerald-300">Terms</a>
    </div>
  </div>
</footer>

      </main>
    </div>
  );
}

export default LandingPage;
