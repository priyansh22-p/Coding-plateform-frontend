import React, { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  // ✅ CORRECT handleChange
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ✅ SINGLE handleSubmit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await fetch("http://localhost:3000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      alert("Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      alert("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-900 via-gray-900 to-slate-800 text-slate-100 px-6 py-16">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-emerald-300 mb-8">
          Contact Us
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-slate-800/40 p-8 rounded-2xl space-y-5"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-700"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-700"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={form.message}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-700"
          />

          <button
            type="submit"
            className="w-full bg-amber-400 text-slate-900 font-semibold py-3 rounded-full"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
