import Films from '../widgets/Films.jsx'

export default function FilmSection() {
  return (
    <>
      <section className="sec-dk" id="film" aria-labelledby="filmT">
        <div className="wrap">
          <div className="head" style={{ justifyContent: "center", textAlign: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div className="eyebrow" data-reveal="">
                {"The film"}
              </div>
              <h2 id="filmT" data-lines="" style={{ marginInline: "auto" }}>
                {"Your health identity starts here."}
              </h2>
            </div>
          </div>
          <Films />
          <div className="film-meta" data-reveal="" style={{ "--d": "200" }}>
            <span>
              {"Smart Health ID Card"}
            </span>
            <span>
              {"Patient-consent-based access"}
            </span>
            <span>
              {"Participating healthcare providers"}
            </span>
          </div>
        </div>
      </section>
    </>
  )
}
