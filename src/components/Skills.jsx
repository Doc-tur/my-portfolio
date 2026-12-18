import React from 'react';

const skillGroups = [
  { title: 'Frontend', icon: 'bi-window', skills: ['React.js', 'React Native', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Bootstrap 5'] },
  { title: 'Backend', icon: 'bi-braces', skills: ['Node.js', 'Express.js', 'PHP', 'REST APIs', 'Authentication & Authorization'] },
  { title: 'Databases & tools', icon: 'bi-database', skills: ['MongoDB', 'MySQL', 'Git', 'GitHub', 'Postman', 'Cloudinary', 'Expo'] }
];

function Skills() {
  return (
    <section id="skills" className="section-pad skills-section">
      <div className="container">
        <div className="section-label">02 / TOOLKIT</div>
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-5">
          <h2 className="section-heading mb-0">Technologies I <span>work with.</span></h2>
          <p className="muted-copy mb-1">A growing toolkit for end-to-end development.</p>
        </div>
        <div className="row g-4">
          {skillGroups.map((group) => (
            <div className="col-lg-4" key={group.title}>
              <div className="skill-card h-100">
                <div className="skill-icon"><i className={`bi ${group.icon}`} /></div>
                <h3>{group.title}</h3>
                <div className="skill-list">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
