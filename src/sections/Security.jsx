import SecurityGrid from '../widgets/SecurityGrid.jsx'

export default function Security() {
  return (
    <>
      <section className="sec-mist" id="security" aria-labelledby="secT">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="eyebrow" data-reveal="">
                {"Your privacy matters"}
              </div>
              <h2 id="secT" data-lines="">
                {"Eight security principles."}
              </h2>
            </div>
            <p data-lines="" style={{ "--base": "200ms" }}>
              {"Patient-centred privacy and controlled information sharing. A card scan or NFC tap alone does not grant access."}
            </p>
          </div>
          <SecurityGrid />
        </div>
      </section>
    </>
  )
}
