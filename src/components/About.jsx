import React from 'react';

function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container">
        <div className="section-label">01 / ABOUT ME</div>
        <div className="row gy-4">
          <div className="col-lg-5"><h2 className="section-heading">Turning ideas<br /><span>into useful software.</span></h2></div>
          <div className="col-lg-6 offset-lg-1">
            <p className="about-lead">I'm a developer focused on building reliable, intuitive applications for real-world needs.</p>
            <p className="muted-copy">My work spans frontend interfaces, backend services, database integration, and mobile app development. I enjoy taking a product from an idea to a working experience — thinking through the user journey, building the functionality, and improving the details along the way.</p>
            <div className="about-facts row g-3 mt-4">
              <div className="col-6"><div className="fact-card"><strong>Web</strong><span>Responsive applications</span></div></div>
              <div className="col-6"><div className="fact-card"><strong>Mobile</strong><span>Cross-platform apps</span></div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
