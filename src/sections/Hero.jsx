export default function Hero() {
  return (
    <>
      <div className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="welcome-chip">
              <i aria-hidden="true">
                {"✦"}
              </i>
              <span id="welcomeLine">
                {"Welcome to Med Guardian"}
              </span>
            </div>
            <h1 data-lines="manual">
              <span className="ln" style={{ "--li": "0" }}>
                <span>
                  {"One Card."}
                </span>
              </span>
              <span className="ln" style={{ "--li": "1" }}>
                <span>
                  <em>
                    {"One Health ID."}
                  </em>
                </span>
              </span>
            </h1>
            <p className="lead" data-lines="" style={{ "--base": "260ms" }}>
              {"Every second counts. Med Guardian is a Smart Health ID that helps you organise and share your available medical information with authorised healthcare professionals, through NFC, QR and compatible healthcare systems."}
            </p>
            <div className="hero-cta" data-reveal="" style={{ "--d": "520" }}>
              <a className="btn btn-primary" href="#cards">
                {"See the four cards →"}
              </a>
              <a className="btn btn-ghost" href="#film" id="watchFilm">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                  <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5z" />
                </svg>
                {" Watch the film"}
              </a>
              <a className="btn btn-ghost" href="#builder">
                {"Create your own"}
              </a>
            </div>
            <p className="hero-hello" id="heroHello">
              {"Your name is ready in the card builder below."}
            </p>
          </div>
          <div className="hero-art" id="heroArt">
            <div className="orbit" aria-hidden="true">
              <i />
              <i />
              <i />
              <b />
            </div>
            <div className="stack">
              <div id="heroCard" />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
