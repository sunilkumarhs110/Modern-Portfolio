// App.tsx
import React from "react";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <header className="bg-gray-800 text-white p-6 text-center text-2xl font-bold">
        Simple React + Vite Website
      </header>

      <nav className="bg-gray-700 text-white p-3 flex justify-center gap-6 font-semibold">
        <a href="#home" className="hover:underline">Home</a>
        <a href="#about" className="hover:underline">About</a>
        <a href="#contact" className="hover:underline">Contact</a>
      </nav>

      <section id="home" className="max-w-xl mx-auto bg-white rounded-2xl shadow p-6 mt-6">
        <h2 className="text-xl font-bold mb-2">Welcome!</h2>
        <p>This is a simple website built using React and Vite.</p>
      </section>

      <section id="about" className="max-w-xl mx-auto bg-white rounded-2xl shadow p-6 mt-6">
        <h2 className="text-xl font-bold mb-2">About</h2>
        <p>This is an example React app with basic layout and styling.</p>
      </section>

      <section id="contact" className="max-w-xl mx-auto bg-white rounded-2xl shadow p-6 mt-6">
        <h2 className="text-xl font-bold mb-2">Contact</h2>
        <p>Email: example@mail.com</p>
      </section>

      <footer className="text-center p-4 bg-gray-800 text-white mt-6">
        © 2025 Simple React Site
      </footer>
    </div>
  );
}
