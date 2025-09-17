import React, { useState } from "react";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending…");

    try {
      const response = await fetch("https://formspree.io/f/yourFormID", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("Message sent!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("Something went wrong. Please try again.");
      }
    } catch (err) {
      setStatus("Network error. Try later.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-300 p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl bg-white shadow-md rounded-xl p-8 space-y-6"
      >
        <h1 className="text-3xl font-bold text-center text-purple-600">
          Send me a message!
        </h1>
        <p className="text-center text-gray-600">
          Got a question or proposal, or just want to say hello? Go ahead.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="border-b border-gray-300 focus:border-purple-500 w-full p-2 outline-none"
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            className="border-b border-gray-300 focus:border-purple-500 w-full p-2 outline-none"
          />
        </div>

        <textarea
          name="message"
          placeholder="Your Message"
          rows="4"
          value={formData.message}
          onChange={handleChange}
          required
          className="border-b border-gray-300 focus:border-purple-500 w-full p-2 outline-none"
        ></textarea>

        <button
          type="submit"
          className="border border-purple-500 text-purple-600 px-6 py-2 rounded hover:bg-purple-500 hover:text-white transition-colors w-full md:w-auto mx-auto block"
        >
          Send
        </button>

        {status && (
          <p className="text-center text-sm text-gray-600 mt-2">{status}</p>
        )}
      </form>
    </div>
  );
};

export default ContactForm;
