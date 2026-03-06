import React from "react";

export default function Contact() {
  return (
    <section className="min-h-screen w-full bg-black text-white px-6 md:px-16 py-24 flex flex-col items-center">

      {/* Title */}
      <div className="text-center max-w-3xl">
        <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tight">
          Contact Us
        </h1>

        <p className="text-gray-400 mt-6 text-lg md:text-xl">
          Have a project in mind or want to collaborate?  
          We'd love to hear from you. Let's create something meaningful together.
        </p>
      </div>

      {/* Form */}
      <div className="w-full max-w-3xl mt-16">

        <form className="flex flex-col gap-6">

          {/* Name */}
          <input
            type="text"
            placeholder="Your Name"
            className="bg-transparent border-b border-gray-600 py-4 outline-none focus:border-[#D3FD50] transition"
          />

          {/* Email */}
          <input
            type="email"
            placeholder="example@gmail.com"
            className="bg-transparent border-b border-gray-600 py-4 outline-none focus:border-[#D3FD50] transition"
          />

          {/* Subject */}
          <input
            type="text"
            placeholder="Subject"
            className="bg-transparent border-b border-gray-600 py-4 outline-none focus:border-[#D3FD50] transition"
          />

          {/* Message */}
          <textarea
            rows="5"
            placeholder="Your Message"
            className="bg-transparent border-b border-gray-600 py-4 outline-none resize-none focus:border-[#D3FD50] transition"
          />

          {/* Button */}
          <button
            type="submit"
            className="mt-6 rounded-2xl bg-[#D3FD50] text-black font-semibold py-4 uppercase tracking-wide transition duration-300 ease-in-out hover:scale-105 "
          >
            Send Message
          </button>

        </form>
      </div>

      {/* Contact Info */}
      <div className="mt-20 text-center text-gray-400">

        <p>Email: hello@ninezero.agency</p>
        <p className="mt-2">Phone: +91 98765 43210</p>

        <div className="flex gap-6 justify-center mt-6 text-white">
          <a href="#">Instagram</a>
          <a href="#">LinkedIn</a>
          <a href="#">Twitter</a>
        </div>

      </div>

    </section>
  );
}