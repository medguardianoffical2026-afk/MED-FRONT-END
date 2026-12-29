import FieldGrid from '../widgets/FieldGrid.jsx'

export default function GettingStarted() {
  return (
    <>
      <section className="sec-dk" id="field" aria-labelledby="fieldT">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="eyebrow" data-reveal="">
                {"Getting started"}
              </div>
              <h2 id="fieldT" data-lines="">
                {"Your health identity starts here."}
              </h2>
            </div>
            <p data-lines="" style={{ "--base": "200ms" }}>
              {"Getting started with Med Guardian is designed to be simple."}
            </p>
          </div>
          <FieldGrid />
        </div>
      </section>
    </>
  )
}
