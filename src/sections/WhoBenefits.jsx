import WhoGrid from '../widgets/WhoGrid.jsx'

export default function WhoBenefits() {
  return (
    <>
      <section className="sec-lt" id="benefits" aria-labelledby="whoT">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="eyebrow" data-reveal="">
                {"Who benefits"}
              </div>
              <h2 id="whoT" data-lines="">
                {"One Health ID. Multiple connections."}
              </h2>
            </div>
            <p data-lines="" style={{ "--base": "200ms" }}>
              {"Benefits for patients, doctors, hospitals and families."}
            </p>
          </div>
          <WhoGrid />
        </div>
      </section>
    </>
  )
}
