export default function DelModal() {
  return (
    <>
      <div className="bkm" id="delModal" role="dialog" aria-modal="true" aria-labelledby="delT" hidden>
        <div className="bkm-box">
          <div className="eyebrow" style={{ color: "#d6293e" }}>
            {"Account settings"}
          </div>
          <h3 id="delT">
            {"Delete your account"}
          </h3>
          <p className="hint">
            {"For your security, enter your password first. Then choose one option below."}
          </p>
          <div className="fld" style={{ marginTop: "14px" }}>
            <label htmlFor="dPass">
              {"Your password"}
            </label>
            <input className="in" id="dPass" type="password" autoComplete="current-password" />
          </div>
          <div className="del-opt">
            <h4>
              {"Delete account"}
            </h4>
            <p>
              {"Your account is switched off and you are logged out. Log in again within 30 days to restore it. After 30 days it is removed for good."}
            </p>
            <button className="btn btn-warn" id="dSoft" type="button">
              {"Delete account"}
            </button>
          </div>
          <div className="del-opt perm">
            <h4>
              {"Delete permanently"}
            </h4>
            <p>
              {"Your account, saved sample card and last booking details are erased from this browser right now. This cannot be undone."}
            </p>
            <div className="fld">
              <label htmlFor="dConfirm">
                {"Type DELETE to confirm"}
              </label>
              <input className="in" id="dConfirm" autoComplete="off" autoCapitalize="characters" spellCheck="false" placeholder="DELETE" />
            </div>
            <button className="btn btn-danger" id="dPerm" type="button" disabled>
              {"Delete permanently"}
            </button>
          </div>
          <div className="err" id="dErr" role="alert" style={{ marginTop: "10px" }} />
          <div className="bkm-act">
            <button className="btn btn-line" id="dCancel" type="button">
              {"Cancel"}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
