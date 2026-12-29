export default function Benefits() {
  return (
    <>
      <section className="sec-mist" id="factory" aria-labelledby="facT">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="eyebrow" data-reveal="">
                {"Benefits for patients"}
              </div>
              <h2 id="facT" data-lines="">
                {"One Health ID. More organised healthcare."}
              </h2>
            </div>
            <p data-lines="" style={{ "--base": "200ms" }}>
              {"Eight ways Med Guardian aims to support patients and families."}
            </p>
          </div>
          <div className="fx-grid">
            <div>
              <div className="vframe" id="facVFrame" data-reveal="">
                <img className="vlock-img" src="images/img-4.jpg" alt="" aria-hidden="true" />
                <div className="vlock" role="img" aria-label="Video - locked">
                  <span className="lk">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="4.5" y="10.5" width="15" height="10" rx="2.2" />
                      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
                      <circle cx="12" cy="15.5" r="1.4" />
                    </svg>
                  </span>
                  <span className="lt">
                    {"Locked"}
                  </span>
                  <span className="lm">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M11 5 6 9H3v6h3l5 4z" />
                      <path d="m16 9 5 6M21 9l-5 6" />
                    </svg>
                    {"No sound"}
                  </span>
                </div>
              </div>
              <div className="fx-stats" data-reveal="" style={{ "--d": "150" }}>
                <div>
                  <b>
                    {"8"}
                  </b>
                  <span>
                    {"patient benefits"}
                  </span>
                </div>
                <div>
                  <b>
                    {"NFC + QR"}
                  </b>
                  <span>
                    {"ways to connect"}
                  </span>
                </div>
                <div>
                  <b>
                    {"Consent"}
                  </b>
                  <span>
                    {"controls access"}
                  </span>
                </div>
              </div>
            </div>
            <ol className="chap" id="chap" aria-label="Patient benefits">
              <li data-t="0">
                <button type="button">
                  <span className="n">
                    {"01"}
                  </span>
                  <span>
                    <b>
                      {"Organised medical information"}
                    </b>
                    <small>
                      {"Prescriptions, lab, imaging and other documents together"}
                    </small>
                  </span>
                  <span className="t" />
                </button>
              </li>
              <li data-t="2">
                <button type="button">
                  <span className="n">
                    {"02"}
                  </span>
                  <span>
                    <b>
                      {"Easier hospital visits"}
                    </b>
                    <small>
                      {"Present your card or QR code"}
                    </small>
                  </span>
                  <span className="t" />
                </button>
              </li>
              <li data-t="4">
                <button type="button">
                  <span className="n">
                    {"03"}
                  </span>
                  <span>
                    <b>
                      {"Prescription accessibility"}
                    </b>
                    <small>
                      {"Less dependence on paper copies"}
                    </small>
                  </span>
                  <span className="t" />
                </button>
              </li>
              <li data-t="8">
                <button type="button">
                  <span className="n">
                    {"04"}
                  </span>
                  <span>
                    <b>
                      {"Medical history continuity"}
                    </b>
                    <small>
                      {"Doctors can review available history"}
                    </small>
                  </span>
                  <span className="t" />
                </button>
              </li>
              <li data-t="12">
                <button type="button">
                  <span className="n">
                    {"05"}
                  </span>
                  <span>
                    <b>
                      {"Allergy information"}
                    </b>
                    <small>
                      {"An extra reference for authorised professionals"}
                    </small>
                  </span>
                  <span className="t" />
                </button>
              </li>
              <li data-t="14">
                <button type="button">
                  <span className="n">
                    {"06"}
                  </span>
                  <span>
                    <b>
                      {"Family healthcare support"}
                    </b>
                    <small>
                      {"Accounts and permissions for eligible family"}
                    </small>
                  </span>
                  <span className="t" />
                </button>
              </li>
              <li data-t="17">
                <button type="button">
                  <span className="n">
                    {"07"}
                  </span>
                  <span>
                    <b>
                      {"Emergency contact support"}
                    </b>
                    <small>
                      {"Contacts linked in advance"}
                    </small>
                  </span>
                  <span className="t" />
                </button>
              </li>
              <li data-t="20">
                <button type="button">
                  <span className="n">
                    {"08"}
                  </span>
                  <span>
                    <b>
                      {"Better information control"}
                    </b>
                    <small>
                      {"Manage who can access your information"}
                    </small>
                  </span>
                  <span className="t" />
                </button>
              </li>
            </ol>
          </div>
        </div>
      </section>
    </>
  )
}
