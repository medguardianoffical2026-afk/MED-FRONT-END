export default function Footer() {
  return (
    <>
      <footer>
        <div className="wrap">
          <div className="foot">
            <span className="logo" style={{ height: "48px" }} role="img" aria-label="Med Guardian" />
            <nav className="foot-links" aria-label="Footer">
              <a href="#about">
                {"About"}
              </a>
              <a href="#film">
                {"Film"}
              </a>
              <a href="#cards">
                {"Our cards"}
              </a>
              <a href="#factory">
                {"Patient benefits"}
              </a>
              <a href="#ecosystem">
                {"Ecosystem"}
              </a>
              <a href="#security">
                {"Security"}
              </a>
              <a href="#builder">
                {"Create yours"}
              </a>
              <a href="#bookForm">
                {"Book a card"}
              </a>
              <a href="#contact">
                {"Contact"}
              </a>
            </nav>
          </div>
          <div className="foot-contact">
            <span>
              {"www.medguardian.in"}
            </span>
            <a href="tel:18001234567">
              {"1800 123 4567"}
            </a>
            <a href="mailto:medguardian2026@gmail.com">
              {"medguardian2026@gmail.com"}
            </a>
          </div>
          <div className="foot-bot">
            <span>
              {"© "}
              <span id="yr" />
              {" Med Guardian. Every second counts."}
            </span>
            <span>
              {"Cards shown are samples. Names and numbers are made up."}
            </span>
          </div>
          <div className="mega" id="mega" role="img" aria-label="MedGuardian">
            <svg viewBox="0 0 1000 175" aria-hidden="true" focusable="false">
              <defs>
                <linearGradient id="megaG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#ffffff" />
                  <stop offset=".5" stopColor="#8fc0ff" />
                  <stop offset="1" stopColor="#2f7bff" stopOpacity=".3" />
                </linearGradient>
              </defs>
              <text x="0" y="150" fontSize="158" textLength="1000" lengthAdjust="spacingAndGlyphs">
                {"MedGuardian"}
              </text>
            </svg>
          </div>
        </div>
      </footer>
    </>
  )
}
