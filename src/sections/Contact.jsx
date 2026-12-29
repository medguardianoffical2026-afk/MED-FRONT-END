export default function Contact() {
  return (
    <>
      <section className="dark" id="contact" aria-labelledby="conT">
        <div className="wrap contact-grid">
          <div>
            <div className="eyebrow" data-reveal="">
              {"Contact"}
            </div>
            <h2 id="conT" data-lines="">
              {"A connected healthcare future."}
            </h2>
            <p data-lines="" style={{ "--base": "200ms" }}>
              {"Reach the Med Guardian team, or open the partner portal for doctors and hospitals."}
            </p>
            <ul className="cinfo" data-stagger="">
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
                <a href="mailto:medguardian2026@gmail.com">
                  {"medguardian2026@gmail.com"}
                </a>
              </li>
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="9.5" />
                  <path d="M2.5 12h19M12 2.5c3 3 3 16.5 0 19M12 2.5c-3 3-3 16.5 0 19" />
                </svg>
                <span>
                  {"www.medguardian.in"}
                </span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                </svg>
                <a href="tel:18001234567">
                  {"1800 123 4567"}
                </a>
              </li>
            </ul>
            <div className="con-links">
              <a className="btn btn-primary" href="#bookForm">
                {"Book a card →"}
              </a>
            </div>
          </div>
          <div className="persp">
            <div className="portal" data-reveal="" style={{ "--d": "120" }}>
              <img src="images/img-5.jpg" alt="Med Guardian doctor" width="670" height="456" decoding="async" />
              <div className="pbody">
                <h3>
                  {"Partner portals"}
                </h3>
                <p>
                  {"Restricted pages for authorised doctors and hospital teams. An access code is required."}
                </p>
                <div className="pbtns">
                  <a className="btn btn-primary" href="doctor-portal.html">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="5" y="11" width="14" height="9" rx="2" />
                      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                    </svg>
                    {"Doctor page"}
                  </a>
                  <a className="btn btn-ghost" href="hospital-portal.html">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="5" y="11" width="14" height="9" rx="2" />
                      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                    </svg>
                    {"Hospital page"}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
