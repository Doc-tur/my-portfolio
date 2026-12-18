import React from 'react';

function Education() {
  return (
    <section className="education-section section-pad">
      <div className="container">
        <div className="section-label">04 / BACKGROUND</div>
        <div className="row gy-4">
          <div className="col-lg-5"><h2 className="section-heading">Learning is part<br /><span>of the process.</span></h2></div>
          <div className="col-lg-6 offset-lg-1">
            <div className="timeline-item"><span className="timeline-year">2020 — 2024</span><div><h3>B.Sc. Chemistry</h3><p>Lagos State University (LASU)</p></div></div>
            <div className="timeline-item"><span className="timeline-year">2025 — 2027</span><div><h3>Web Development Internship</h3><p>GlobalTech World Computer Institute</p></div></div>
            <div className="timeline-item"><span className="timeline-year">Ongoing</span><div><h3>Continuous development</h3><p>Building projects and strengthening full-stack and mobile development skills.</p></div></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
