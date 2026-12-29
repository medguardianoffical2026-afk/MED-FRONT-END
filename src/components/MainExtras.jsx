export default function MainExtras() {
  return (
    <>
      <div className="bkm" id="bkModal" role="dialog" aria-modal="true" aria-labelledby="bkmT" hidden>
        <div className="bkm-box">
          <div id="bkReviewV">
            <div className="eyebrow">
              {"Step 3 · Double-check"}
            </div>
            <h3 id="bkmT">
              {"Are all your details correct?"}
            </h3>
            <p className="hint">
              {"Please check each line carefully. Your card is printed exactly as shown."}
            </p>
            <div className="bkm-card" id="bkmCard" />
            <dl className="bkm-dl" id="bkmList" />
            <label className="chk">
              <input type="checkbox" id="kSure" />
              <span>
                {"I have checked all the details above and they are correct."}
              </span>
            </label>
            <label className="chk">
              <input type="checkbox" id="kAgree" />
              <span>
                {"I agree that Med Guardian may contact me about this booking and store these details to do so."}
              </span>
            </label>
            <div className="err" id="kSureE" />
            <div className="bkm-act">
              <button className="btn btn-line" type="button" id="kEdit">
                {"← Edit details"}
              </button>
              <button className="btn btn-primary" type="button" id="kConfirm">
                {"Confirm booking"}
              </button>
            </div>
          </div>
          <div id="bkDoneV" hidden className="bkm-done" />
        </div>
      </div>
    </>
  )
}
