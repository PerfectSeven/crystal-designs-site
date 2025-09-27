import React, { useRef } from 'react';
import useScrollAnimation from './hooks/useScrollAnimation';


function Projects() {
  const cardRefs = [useRef(), useRef(), useRef()];
  useScrollAnimation(cardRefs, { stagger: 250 });

  const projects = [
    {
      img: '/sunglasses pic.jpg',
      label: 'Brand Identity',
      className: 'card1',
    },
    {
      img: '/skincare-prdct.jpg',
      label: 'Website Design',
      className: 'card2',
    },
    {
      img: '/skincare-product.avif',
      label: 'Template Design',
      className: 'card3',
    },
  ];

  return (
    <div className="projects-container">
      <div className="heading">
        <div>
          <h2>RECENT PROJECTS</h2>
          <p>Selected projects that blend bold creativity with smart strategy</p>
        </div>
        <button className="see-portfolio">See our Portfolio</button>
      </div>

      <div className="cards-container">
        <div className="cards">
          {projects.map((project, i) => (
            <div
              key={i}
              ref={cardRefs[i]}
              className={`${project.className} move-up hidden`}
            >
              <img className="card-image" src={project.img} alt={project.label} />
              <button>{project.label}</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Projects;
