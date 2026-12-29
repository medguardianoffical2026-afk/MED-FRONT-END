export default function About() {
  return (
    <>
      <section id="about" aria-labelledby="aboutT">
        <div className="wrap about-grid">
          <div>
            <div className="eyebrow" data-reveal="">
              {"Why Med Guardian?"}
            </div>
            <h2 id="aboutT" data-lines="">
              {"Your medical history shouldn't be difficult to find."}
            </h2>
            <p data-lines="" style={{ "--base": "200ms" }}>
              {"Searching for old prescriptions, carrying multiple reports, losing documents and explaining your history again at every hospital: your healthcare journey should be more organised. Med Guardian is a proposed Smart Health ID and healthcare connectivity platform that aims to make your medical information easier to manage and share."}
            </p>
            <p data-lines="" style={{ "--base": "380ms" }}>
              {"Your card does not physically store your medical history. It carries a unique Health ID, and access requires authentication, permissions and your consent."}
            </p>
            <div className="facts" data-reveal="" style={{ "--d": "300" }}>
              <span>
                {"Barcode"}
              </span>
              <span>
                {"QR code"}
              </span>
              <span>
                {"NFC tap"}
              </span>
              <span>
                {"Every second counts"}
              </span>
            </div>
          </div>
          <div className="pillars persp" data-stagger="">
            <div className="pillar spot" data-shine="">
              <svg viewBox="0 0 40 40" aria-hidden="true">
                <circle cx="20" cy="14" r="6" />
                <path d="M7 34c1-8 6-12 13-12s12 4 13 12" />
                <circle cx="20" cy="20" r="18" />
              </svg>
              <h3>
                {"Identity"}
              </h3>
              <p>
                {"A unique Health ID that connects through barcode, QR code or NFC tap."}
              </p>
            </div>
            <div className="pillar spot" data-shine="">
              <svg viewBox="0 0 40 40" aria-hidden="true">
                <path d="M10 4h14l8 8v24H10z" />
                <path d="M24 4v8h8M15 20h12M15 26h12M15 32h8" />
              </svg>
              <h3>
                {"Records"}
              </h3>
              <p>
                {"Prescriptions, lab and imaging reports, allergies and history, organised where available."}
              </p>
            </div>
            <div className="pillar spot" data-shine="">
              <svg viewBox="0 0 40 40" aria-hidden="true">
                <path d="M20 34S5 25 5 14.5C5 9.5 9 6 13 6c3 0 5.500 1.700 7 4.500C21.500 7.700 24 6 27 6c4 0 8 3.500 8 8.500C35 25 20 34 20 34z" />
                <path d="M8 20h6l3-6 4 11 3-5h8" />
              </svg>
              <h3>
                {"Care"}
              </h3>
              <p>
                {"Authorised doctors can review permitted information for better continuity of care."}
              </p>
            </div>
            <div className="pillar spot" data-shine="">
              <svg viewBox="0 0 40 40" aria-hidden="true">
                <path d="M20 4l14 5v10c0 9-6 15-14 18C12 34 6 28 6 19V9z" />
                <path d="M13 20l5 5 9-10" />
              </svg>
              <h3>
                {"Secure"}
              </h3>
              <p>
                {"Authentication, patient consent, role-based permissions and access audit logs."}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
