export default function Faq() {
  return (
    <>
      <section className="sec-mist" id="faq" aria-labelledby="faqT">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="eyebrow" data-reveal="">
                {"Frequently asked questions"}
              </div>
              <h2 id="faqT" data-lines="">
                {"Answers to common questions."}
              </h2>
            </div>
          </div>
          <div style={{ display: "grid", gap: "12px" }}>
            <details className="card-lt" data-reveal="" style={{ padding: "18px 22px" }}>
              <summary style={{ cursor: "pointer", fontWeight: "700" }}>
                {"What is a Med Guardian Smart Health ID Card?"}
              </summary>
              <p style={{ margin: "10px 0 0" }}>
                {"A healthcare identification card carrying a unique Health ID, supporting identification through compatible barcode, QR and NFC technologies."}
              </p>
            </details>
            <details className="card-lt" data-reveal="" style={{ padding: "18px 22px" }}>
              <summary style={{ cursor: "pointer", fontWeight: "700" }}>
                {"Does the card store my medical records?"}
              </summary>
              <p style={{ margin: "10px 0 0" }}>
                {"No. It carries a unique identifier. Records are maintained through the configured digital platform or connected healthcare systems."}
              </p>
            </details>
            <details className="card-lt" data-reveal="" style={{ padding: "18px 22px" }}>
              <summary style={{ cursor: "pointer", fontWeight: "700" }}>
                {"Can I use it at any hospital?"}
              </summary>
              <p style={{ margin: "10px 0 0" }}>
                {"You can present it for identification, but access to medical information depends on participating providers, compatible systems and authorised integration."}
              </p>
            </details>
            <details className="card-lt" data-reveal="" style={{ padding: "18px 22px" }}>
              <summary style={{ cursor: "pointer", fontWeight: "700" }}>
                {"Can doctors see my records without permission?"}
              </summary>
              <p style={{ margin: "10px 0 0" }}>
                {"A card scan or NFC tap alone should not grant access. Authentication, permissions and patient consent determine access."}
              </p>
            </details>
            <details className="card-lt" data-reveal="" style={{ padding: "18px 22px" }}>
              <summary style={{ cursor: "pointer", fontWeight: "700" }}>
                {"Can I access previous prescriptions?"}
              </summary>
              <p style={{ margin: "10px 0 0" }}>
                {"Available prescriptions can be organised and shared through supported workflows, subject to record availability and permissions."}
              </p>
            </details>
            <details className="card-lt" data-reveal="" style={{ padding: "18px 22px" }}>
              <summary style={{ cursor: "pointer", fontWeight: "700" }}>
                {"What happens if I lose my card?"}
              </summary>
              <p style={{ margin: "10px 0 0" }}>
                {"Report it for deactivation or replacement through the support process. Your digital Health ID and records are managed separately from the physical card."}
              </p>
            </details>
            <details className="card-lt" data-reveal="" style={{ padding: "18px 22px" }}>
              <summary style={{ cursor: "pointer", fontWeight: "700" }}>
                {"Does Med Guardian replace my hospital's HMS?"}
              </summary>
              <p style={{ margin: "10px 0 0" }}>
                {"No. It is a complementary healthcare connectivity layer."}
              </p>
            </details>
            <details className="card-lt" data-reveal="" style={{ padding: "18px 22px" }}>
              <summary style={{ cursor: "pointer", fontWeight: "700" }}>
                {"Is Med Guardian an emergency medical service?"}
              </summary>
              <p style={{ margin: "10px 0 0" }}>
                {"No. Emergency Link is a supplementary contact-support feature."}
              </p>
            </details>
          </div>
        </div>
      </section>
    </>
  )
}
