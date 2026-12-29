export default function Cards() {
  return (
    <>
      <section className="dark" id="cards" aria-labelledby="cardsT">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="eyebrow" data-reveal="">
                {"Our cards"}
              </div>
              <h2 id="cardsT" data-lines="">
                {"Choose your health identity."}
              </h2>
            </div>
            <p data-lines="" style={{ "--base": "200ms" }}>
              {"One Health ID concept. Four card options. Press See more for features, how it works and security notes."}
            </p>
          </div>
          <div className="showcase">
            <div className="stage-frame" id="stageFrame" data-theme="blue">
              <div className="stage" id="stage" aria-roledescription="carousel" aria-label="Med Guardian cards" />
              <button className="arrow prev" id="prevBtn" type="button" aria-label="Previous card">
                <svg viewBox="0 0 24 24">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>
              <button className="arrow next" id="nextBtn" type="button" aria-label="Next card">
                <svg viewBox="0 0 24 24">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
              <div className="dots" id="dots" role="tablist" aria-label="Choose a card" />
            </div>
            <div className="info" id="info" aria-live="polite" />
          </div>
          <div className="more" id="more">
            <div>
              <div className="more-in" id="moreIn" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
