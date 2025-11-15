import React from "react";

function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>

      <div className="project-grid">

        <div className="project-card">
          <h3>E-Commerce Website for Personal Fitness</h3>
          <p>
            Developed a complete e-commerce fitness store using HTML, CSS, JavaScript, 
            and Django. Implemented user authentication, product pages, and cart features.
          </p>
        </div>

        <div className="project-card">
          <h3>Regional Tour Planning Website</h3>
          <p>
            Built an interactive tourism planning website using HTML, CSS and JavaScript. 
            Implemented destination pages, itinerary suggestions, and a clean UI layout.
          </p>
        </div>

        <div className="project-card">
          <h3>Sentiment Analyzer (Facial Emotion Recognition)</h3>
          <p>
            Built a deep learning based model for emotion detection using facial expressions. 
            Applied machine learning techniques for image-based sentiment recognition.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Projects;
