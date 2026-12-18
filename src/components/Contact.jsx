
import React from 'react';

function Contact() {
  return (
    <section id="contact" className="contact-section section-pad">
      <div className="container">
        <div className="contact-panel">
          <div className="section-label">05 / GET IN TOUCH</div>

          <div className="row align-items-end gy-4">
            <div className="col-lg-8">
              <h2>
                Have an idea?<br />
                <span>Let's build it.</span>
              </h2>
              <p>
                I'm open to opportunities, collaborations, and conversations
                about building useful digital products.
              </p>
            </div>

            <div className="col-lg-4 text-lg-end">
              <a
                className="btn btn-accent btn-lg"
                href="mailto: emiabatamukhtar7@gmail.com"
              >
                Send me an email
                <i className="bi bi-arrow-up-right ms-2" />
              </a>
            </div>
          </div>

          <div className="contact-links">
            <a
              href="https://wa.me/2349167950914"
              target="_blank"
              rel="noreferrer"
            >
              <i className="bi bi-whatsapp me-2" />
              WhatsApp
              <i className="bi bi-arrow-up-right ms-1" />
            </a>

            <a href="tel:+2347018440743">
              <i className="bi bi-telephone me-2" />
              +234 701 844 0743
            </a>

            <a href="tel:+2349167950914">
              <i className="bi bi-telephone me-2" />
              +234 916 795 0914
            </a>

            <a
              href="https://github.com/Doc-tur"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <i className="bi bi-arrow-up-right" />
            </a>

            <a
              href="https://www.linkedin.com/in/mukhtar-emiabata-349421317/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <i className="bi bi-arrow-up-right" />
            </a>

            <span>Lagos, Nigeria</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
