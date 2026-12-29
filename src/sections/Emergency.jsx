import EmergencyLookup from '../widgets/EmergencyLookup.jsx'
import CardAccess from '../widgets/CardAccess.jsx'

export default function Emergency() {
  return (
    <>
      <section className="sec-warm" id="emergency" aria-labelledby="emT">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="eyebrow" style={{ color: "#e8404f" }} data-reveal="">
                {"Emergency Link"}
              </div>
              <h2 id="emT" data-lines="">
                {"When every second counts."}
              </h2>
            </div>
            <p data-lines="" style={{ "--base": "200ms" }}>
              {"Patients may not always be able to share information in an emergency. Med Guardian aims to support an emergency contact workflow through a linked Health ID."}
            </p>
          </div>
          <div className="em-grid persp">
            <div className="em-card card-lt" data-reveal="">
              <h3>
                {"Emergency lookup"}
              </h3>
              <p className="sub3">
                {"Five steps from identification to contact."}
              </p>
              <EmergencyLookup />
            </div>
            <div className="em-card card-lt" data-reveal="" style={{ "--d": "140" }}>
              <h3>
                {"Card access, six states"}
              </h3>
              <p className="sub3">
                {"A tap alone never grants access. Select a state."}
              </p>
              <CardAccess />
            </div>
            <div className="disclaimer" role="note">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3l10 18H2z" />
                <path d="M12 10v5M12 18v.01" />
              </svg>
              <p>
                <b>
                  {"Important."}
                </b>
                {" Emergency Link is a supplementary support feature. It does not replace emergency medical services. In India, call 112 for emergency assistance."}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
