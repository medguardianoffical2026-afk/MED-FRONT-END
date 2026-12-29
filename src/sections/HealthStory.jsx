export default function HealthStory() {
  return (
    <>
      <section className="story" id="health" aria-labelledby="storyT">
        <div className="story-track">
          <div className="story-pin">
            <div className="wrap">
              <h2 id="storyT">
                {"Your health. Your data. Your control."}
              </h2>
              <p className="story-sub">
                {"Scroll to see the medical information one Health ID can help organise."}
              </p>
            </div>
            <div className="wrap s-stage">
              <div className="s-blob" hidden />
              <div className="s-glass">
                <div className="lg" />
                <div>
                  <div className="gn">
                    {"MG 0000 0000 0000"}
                  </div>
                  <div className="gs">
                    {"Smart Health ID"}
                  </div>
                </div>
              </div>
              <div className="s-bowl">
                <div className="s-bowl-in">
                  <b>
                    {"One Health ID"}
                  </b>
                  <span>
                    {"Prescriptions · Reports · Allergies · History"}
                  </span>
                  <i>
                    {"Your consent controls access"}
                  </i>
                </div>
              </div>
              <div className="s-ring" />
              <svg className="s-cross" viewBox="0 0 24 24">
                <path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z" fill="#fff" fillOpacity=".85" />
              </svg>
              <i className="orb" style={{ left: "30%", top: "14%" }} />
              <i className="orb p" style={{ left: "63%", top: "52%" }} />
              <figure className="w ph p1" data-s=".30" data-z="12">
                <img alt="Knee scan display" src="images/img-1.jpg" />
                <figcaption>
                  {"Joint scans"}
                </figcaption>
              </figure>
              <figure className="w ph p2" data-s=".38" data-z="12">
                <img alt="Skeleton scan display" src="images/img-2.jpg" />
                <figcaption>
                  {"Injury mapping"}
                </figcaption>
              </figure>
              <figure className="w ph p3" data-s=".48" data-z="12">
                <img alt="Hand scan display" src="images/img-3.jpg" />
                <figcaption>
                  {"Hand and nerve scans"}
                </figcaption>
              </figure>
              <figure className="w ph p4" data-s=".56" data-z="12">
                <svg viewBox="0 0 200 130" aria-hidden="true">
                  <path className="ht" d="M100 82C55 55 68 18 88 24q9 3 12 13 3-10 12-13c20-6 33 31-12 58z" />
                  <path className="ecg" pathLength="100" d="M0 105H60l10-12 12 30 14-48 12 40 8-10H200" />
                </svg>
                <figcaption>
                  {"Heart health"}
                </figcaption>
              </figure>
            </div>
            <div className="wrap">
              <div className="s-prog">
                <i />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
