import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import profilePic from './images/profile.jpg';

function Header() {
  return (
    <div className="header">
        <img src={profilePic} alt="Profile" className="profile-pic" />
      <div className="name-title">
        <h1>Althea Luriz</h1>
      </div>
    </div>
  );
}

function Contact() {
  return (
    <div className="contact">
      <h2>Contact</h2>

      <p><strong>Address:</strong> Mapalad, Arayat, Pampanga</p>
      <p><strong>Phone:</strong> +639933039931 </p>
      <p><strong>E-mail:</strong> aeluriz.student@ua.edu.ph </p>
    </div>
  );
}

function Skills() {
  return (
    <div className="skills">
      <h2>Skills</h2>
      <ul>
        <li>• I am a strategic problem - solver who stays calm and logical when tackling technical challenges</li>
        <li>• I am a continuous learner, always exploring new tools and trends to stay current in technology</li>
        <li>• Strong security mindset, proactively protecting data and systems from potential threats</li>
        <li>• Effective communicator, able to explain complex ideas in clear, simple terms</li>
        <li>• Able to adapt and ready to adjust quickly when projects or priorities change</li>
      </ul>
    </div>
  );
}

function Education() {
  return (
    <div className="education">
      <p>
        I have just completed my degree in Information Technology eager to start my career by applying the skills I gained in software development, database management, and network fundamentals. Am seeking an entry-level role where I can apply my academic knowledge and to join a dynamic team where I can grow professionally and contribute to innovative tech solutions.
      </p>
      <h2>Education</h2>
      <div className="education1">
        <p>
          <strong>Bachelor of Science in Information Technology</strong><br />
          University of the Assumption - Del Pilar, San Fernando City, Pampanga
        </p>
        <br />
        <p>
          <strong>(SHS) Accountancy, Business, and Management</strong><br />
          Adelle Grace Montessori School Incorporated - Poblacion, Arayat, Pampanga
        </p>
      </div>
    </div>
  );
}

function JobEntry({ year, title, company, details }) {

  return (
    <div className="job-entry">
      <div className="job-year">{year}</div>
      <div className="job-info">
        <h3>{title}</h3>
        <p className="company">{company}</p>
        <ul>
          {details.map((d, index) => (
            <li key={index}>{d}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Experience() {
  return (
    <div className="experience">
      <h2>Experience</h2>
      <JobEntry
        year="2025 – 
        Current"
        title="TechKada 2025: The Rise of UAce"
        company="CITCLS of UA "
        details={[
          "•  Active involvement and commendable contribution - qualities that shape future-ready innovators and leaders.",
          "•  An IT innovation showcase celebrating creativity, talent, and purpose.",
          "•  Participation reflects academic excellence, integrity, and social-responsibility.",
        ]}
      />
      <JobEntry
        year="2024"
        title="Complete Introduction to SQL Programming"
        company="Udemy"
        details={[
          "• Indicates the entire course was completed as validated by the student.",
          "• Course juration represents the total video hours of the course at time of most recnt.",
          "• Collaborated with manager Yassin Marco and team to accomplish the requiremets.",
        ]}
      />
      <JobEntry
        year="2025"
        title="IT Specialist"
        company="Certiport.org"
        details={[
          "• I have gain an industry-recognized certification.",
          "• Prove my technical competence.",
          "• Increase my career opportunities in the IT field.",
        ]}
      />
    </div>
  );
}

function App() {
  return (
    <div className="app">
      <div className="sidebar">
        <Header />
        <Contact />
        <Skills />
      </div>
      <div className="main">
        <Education />
        <Experience />
      </div>
    </div>
  );
}

export default App;