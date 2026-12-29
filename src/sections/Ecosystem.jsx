import Hub from '../widgets/Hub.jsx'

export default function Ecosystem() {
  return (
    <>
      <section className="sec-lt" id="ecosystem" aria-labelledby="ecoT">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="eyebrow" data-reveal="">
                {"The ecosystem"}
              </div>
              <h2 id="ecoT" data-lines="">
                {"One connected healthcare ecosystem."}
              </h2>
            </div>
            <p data-lines="" style={{ "--base": "200ms" }}>
              {"Our vision is a connected healthcare ecosystem around a single patient Health ID. Select a current or planned module to see its stage. Stages are indicative and may change."}
            </p>
          </div>
          <div className="legend" aria-label="Status key">
            <span className="status st-pilot">
              {"Pilot"}
            </span>
            <span className="status st-dev">
              {"In development"}
            </span>
            <span className="status st-plan">
              {"Planned integration"}
            </span>
          </div>
          <Hub />
        </div>
      </section>
    </>
  )
}
