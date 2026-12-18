import React from 'react';

function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-inner">
        <div className="row align-items-center gy-5">
          <div className="col-lg-8">
            <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</div>
            <p className="hero-kicker">Hello, I'm</p>
            <h1>Emiabata Mukhtar<br /><span>Olakunbi.</span></h1>
            <h2 className="hero-role">Full-Stack &amp; Mobile App Developer</h2>
            <p className="hero-copy">I build practical, user-focused digital products — from responsive web experiences to mobile applications and the APIs that power them.</p>
            <div className="d-flex flex-wrap gap-3 mt-4">
              <a className="btn btn-accent btn-lg" href="#projects">Explore my work <i className="bi bi-arrow-down-right ms-2" /></a>
              <a className="btn btn-quiet btn-lg" href="#contact">Get in touch <i className="bi bi-arrow-up-right ms-2" /></a>
            </div>
            <div className="social-row mt-5">
              <a href="https://github.com/Doc-tur" target="_blank" rel="noreferrer"><i className="bi bi-github" /> GitHub</a>
              <a href="https://www.linkedin.com/in/mukhtar-emiabata-349421317/" target="_blank" rel="noreferrer"><i className="bi bi-linkedin" /> LinkedIn</a>
              <span><i className="bi bi-geo-alt" /> Lagos, Nigeria</span>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="hero-card">
              <div className="orb orb-one" /><div className="orb orb-two" />
              <div className="profile-frame">
                <img src="/profile.png" alt="Mukhtar Emiabata Olakunbi" className="profile-photo" />
                <div className="profile-caption"><span className="pulse-dot" /> Developer · Lagos, Nigeria</div>
              </div>
              <div className="floating-tag tag-top"><i className="bi bi-code-slash" /> Full-stack developer</div>
              <div className="floating-tag tag-bottom"><i className="bi bi-lightning-charge" /> Always learning</div>
            </div>
          </div>
        </div>
        <div className="scroll-hint"><span /> SCROLL TO EXPLORE</div>
      </div>
    </section>
  );
}

export default Hero;
