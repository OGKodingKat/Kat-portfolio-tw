import React from 'react';
import './index.css'; // Make sure sticky-card class with clip-path is here
import rockPaperScissorsImage from './images/rock-paper-scissors.png';
import iceCreamImage from './images/ice-cream-form.png';
import focusFoxImage from './images/focus-fox.png';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">

      {/* Nav Bar */}
      <nav className="sticky top-0 bg-white/90 backdrop-blur-md shadow-md z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold text-gray-900">KatMarie</h1>
          <ul className="flex gap-6 text-gray-900 font-semibold">
            <li><a href="#projects" className="hover:text-pink-400 transition-colors">Projects</a></li>
            <li><a href="#resume" className="hover:text-pink-400 transition-colors">Resume</a></li>
            <li><a href="#contact" className="hover:text-pink-400 transition-colors">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gray-900 p-12 text-center text-white">
        <h1 className="text-5xl font-bold mb-4">Hi, I’m Kat</h1>
        <p className="text-xl text-gray-300">
          Frontend Developer | Collage-style web experiences
        </p>
      </section>

     {/* Projects Section */}
<section id="projects" className="p-12">
  <h2 className="text-3xl font-bold mb-8 text-center">My Projects</h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

    {/* Project 1 */}
    <a
      href="https://ogkodingkat.github.io/rock-paper-scissors/"
      target="_blank"
      rel="noopener noreferrer"
      className="sticky-card block bg-pink-50 p-6 rounded-2xl shadow-lg transform -rotate-6 -translate-y-2 border-t-4 hover:shadow-2xl transition-shadow"
      style={{ borderColor: '#FF87C1' }}
    >
      <img src={rockPaperScissorsImage} alt="rockpaperscissors" className="rounded-lg mb-4" />
      <h3 className="text-xl font-bold mb-2">Rock Paper Scissors Here We Go!</h3>
      <p className="text-gray-800">A web-based version of the classic game built with HTML, CSS, and JavaScript. Players compete against the computer, with instant outcome feedback and score tracking. Fully responsive and interactive, showcasing DOM manipulation and event handling skills.</p>
    </a>

    {/* Project 2 */}
    <a
      href="https://ogkodingkat.github.io/ice-cream-form/"
      target="_blank"
      rel="noopener noreferrer"
      className="sticky-card block bg-yellow-50 p-6 rounded-2xl shadow-lg transform rotate-4 translate-y-2 border-t-4 hover:shadow-2xl transition-shadow"
      style={{ borderColor: '#FFC107' }}
    >
      <img src={iceCreamImage} alt="icecream form img" className="rounded-lg mb-4" />
      <h3 className="text-xl font-bold mb-2">Ice Cream Order Form</h3>
      <p className="text-gray-800">A fun and interactive web form that lets users customize their ice cream orders. Built with HTML, CSS, and JavaScript, this project demonstrates form validation, dynamic UI updates, and user-friendly input handling.</p>
    </a>

    {/* Project 3 */}
    <a
      href="https://github.com/Focus-Fox/focus-fox"
      target="_blank"
      rel="noopener noreferrer"
      className="sticky-card block bg-green-50 p-6 rounded-2xl shadow-lg transform -rotate-3 translate-y-1 border-t-4 hover:shadow-2xl transition-shadow"
      style={{ borderColor: '#9C27B0' }}
    >
      <img src={focusFoxImage} alt="focus fox img" className="rounded-lg mb-4" />
      <h3 className="text-xl font-bold mb-2">Focus Fox Website UI/UX Designer</h3>
      <p className="text-gray-800">Collaborated with the team to shape the visual and user experience of the website. Contributed to layout planning, color schemes, background imagery, and the creative concept of the chatbot.</p>
    </a>

  </div>
</section>


      {/* Resume Section */}
      <section id="resume" className="p-12">
        <h2 className="text-3xl font-bold mb-8 text-center">My Resume</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Qualifications & Skills */}
          <div className="sticky-card bg-pink-50 p-6 rounded-2xl shadow-lg transform rotate-2 -translate-y-1 border-t-4"
               style={{ borderColor: '#FF87C1' }}>
            <h3 className="text-xl font-bold mb-4">Qualifications & Skills</h3>
            <p className="text-gray-900 mb-2"><strong>OS:</strong> Windows, macOS, Linux, Android, iOS</p>
            <p className="text-gray-900 mb-2"><strong>Networking:</strong> TCP/IP, DNS, DHCP, VPNs, Firewalls</p>
            <p className="text-gray-900 mb-2"><strong>Languages & Tools:</strong> HTML, CSS, JS, SQL, Python, TailwindCSS, Git/GitHub, AWS</p>
            <p className="text-gray-900"><strong>Front-End:</strong> HTML, CSS, JS, React.js</p>
          </div>

          {/* Certificates */}
          <div className="sticky-card bg-yellow-50 p-6 rounded-2xl shadow-lg transform -rotate-4 translate-y-1 border-t-4"
               style={{ borderColor: '#FFC107' }}>
            <h3 className="text-xl font-bold mb-4">Certificates</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-900">
              <li>Google IT Support Professional Certificate</li>
              <li>Full Stack Software Developer – AnnieCannons</li>
              <li>Jira: Getting Started – PluralSight</li>
              <li>Responsive Web Design – FreeCodeCamp</li>
              <li>Git & GitHub for Developers – Udemy</li>
              <li>JavaScript Algorithms & Data Structures – FreeCodeCamp</li>
            </ul>
          </div>

          {/* Experience */}
          <div className="sticky-card bg-green-50 p-6 rounded-2xl shadow-lg transform rotate-3 -translate-y-2 border-t-4"
               style={{ borderColor: '#4CAF50' }}>
            <h3 className="text-xl font-bold mb-4">Experience</h3>
            <p className="text-gray-900 mb-2"><strong>AnnieCannons – Software Developer Intern</strong></p>
            <ul className="list-disc list-inside space-y-1 text-gray-900 mb-2">
              <li>Built full-stack apps (React, SQL, APIs)</li>
              <li>Debugged and tested code for functionality</li>
              <li>Agile team collaboration</li>
            </ul>
            <p className="text-gray-900 mb-2"><strong>Front-End Instructor Assistant</strong></p>
            <ul className="list-disc list-inside space-y-1 text-gray-900">
              <li>Assisted students with HTML, CSS, JS, React, SQL</li>
              <li>Guided group coding sessions and encouraged collaboration</li>
            </ul>
          </div>

          {/* Education */}
          <div className="sticky-card bg-purple-50 p-6 rounded-2xl shadow-lg transform -rotate-2 translate-y-2 border-t-4"
               style={{ borderColor: '#9C27B0' }}>
            <h3 className="text-xl font-bold mb-4">Education</h3>
            <p className="text-gray-900 mb-2"><strong>Coding Bootcamp:</strong> AnnieCannons (Remote) | Mar 2024 – Present</p>
            <p className="text-gray-900 mb-2">Full-stack dev, debugging, Agile collaboration</p>
            <p className="text-gray-900"><strong>Century High School:</strong> Rochester, MN | 2009 – 2014</p>
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="p-12">
        <h2 className="text-3xl font-bold mb-8 text-center">Contact Me</h2>
        <div className="max-w-xl mx-auto sticky-card bg-pink-50 p-8 rounded-2xl shadow-lg border-t-4"
             style={{ borderColor: '#FF87C1' }}>
          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-300"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-300"
            />
            <textarea
              placeholder="Your Message"
              className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-300"
              rows={5}
            ></textarea>
            <button
              type="submit"
              className="bg-pink-400 text-white font-bold py-3 rounded-lg hover:bg-pink-500 transition-colors"
            >
              Send Message
            </button>
          </form>
          <p className="text-gray-800 mt-4 text-center">
            Or email me directly at{' '}
            <a href="mailto:adriane.sullivan.dev@gmail.com" className="underline text-pink-400 font-semibold">
              adriane.sullivan.dev@gmail.com
            </a>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-200 p-6 mt-12 text-center">
        <p className="text-gray-900 mb-2">Get in touch:</p>
        <div className="flex justify-center gap-6">
          <a href="mailto:adriane.sullivan.dev@gmail.com" className="text-gray-900 hover:text-pink-400 font-semibold">
            adriane.sullivan.dev@gmail.com
          </a>
          <a href="https://github.com/OGKodingKat" target="_blank" rel="noreferrer" className="text-gray-900 hover:text-pink-400 font-semibold">
            GitHub
          </a>
          <span className="text-gray-900">(512)-985-1344 | Copperas Cove, TX</span>
        </div>
        <p className="text-gray-700 mt-2 text-sm">© 2025 Katerina Marie</p>
      </footer>

    </div>
  );
}

