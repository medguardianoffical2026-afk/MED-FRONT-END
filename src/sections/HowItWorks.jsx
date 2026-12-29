import Pipeline from '../widgets/Pipeline.jsx'

export default function HowItWorks() {
  return (
    <>
      <section className="sec-dk" id="how" aria-labelledby="howT">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="eyebrow" data-reveal="">
                {"How Med Guardian works"}
              </div>
              <h2 id="howT" data-lines="">
                {"Six simple steps to connect your health information."}
              </h2>
            </div>
            <p data-lines="" style={{ "--base": "200ms" }}>
              {"Your card identifies. Your consent controls access."}
            </p>
          </div>
          <Pipeline />
        </div>
      </section>
    </>
  )
}
