import React from 'react';

const projects = [
  {
    number: '01', type: 'Mobile application · Full-stack', name: 'Farm2Table',
    description: 'A farm-to-consumer mobile experience designed to connect agricultural producers and buyers through a clean, accessible app.',
    stack: ['React Native', 'Expo', 'Node.js', 'Express', 'MongoDB'], status: 'In development', link: 'https://github.com/Doc-tur'
  },
  {
    number: '02', type: 'Web application · Full-stack', name: 'Job Board & ATS',
    description: 'A recruitment platform concept with candidate and recruiter workflows, resume uploads, and an application pipeline.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Cloudinary'], status: 'Project build', link: 'https://github.com/Doc-tur'
  },
  {
    number: '03', type: 'Real estate · Web application', name: 'First Saoland Homes',
    description: 'A digital presence for a real-estate business, planned around property discovery, user accounts, and property management.',
    stack: ['React', 'PHP', 'MySQL', 'Bootstrap'], status: 'In development', link: 'https://github.com/Doc-tur/first-saoland-react'
  },
  {
    number: '04', type: 'Web application · E-commerce', name: 'DBlankz Stores',
    description: 'A storefront experience with product categories and a persistent shopping cart using browser storage.',
    stack: ['React', 'JavaScript', 'LocalStorage', 'CSS'], status: 'Portfolio project', link: 'https://github.com/Doc-tur'
  }
];

function Projects() {
  return (
    <section id="projects" className="section-pad">
      <div className="container">
        <div className="section-label">03 / SELECTED WORK</div>
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-5">
          <h2 className="section-heading mb-0">Projects with a <span>purpose.</span></h2>
          <p className="muted-copy mb-1">A selection of things I've built and am developing.</p>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <article className="project-row" key={project.number}>
              <div className="project-number">{project.number}</div>
              <div className="project-main">
                <div className="project-type">{project.type}</div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
              <div className="project-action">
                <span className="project-status">{project.status}</span>
                <a href={project.link} target="_blank" rel="noreferrer" aria-label={`View ${project.name}`}><i className="bi bi-arrow-up-right" /></a>
              </div>
            </article>
          ))}
        </div>
        <p className="github-note">More code and experiments on <a href="https://github.com/Doc-tur" target="_blank" rel="noreferrer">GitHub <i className="bi bi-arrow-up-right" /></a>.</p>
      </div>
    </section>
  );
}

export default Projects;
