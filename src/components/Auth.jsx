import { API_BASE_URL } from '../api/authApi.js'

export default function Auth() {
  return (
    <>
      <div className="auth" id="auth" role="dialog" aria-modal="true" aria-labelledby="authTitle">
        <div className="auth-art" id="authArt">
          <div className="a-orbit" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className="a-glare" aria-hidden="true" />
          <span className="logo" role="img" aria-label="Med Guardian" />
          <div className="auth-mid">
            <div className="auth-card" id="authCardWrap">
              <div id="authCard" />
              <div className="live-hint">
                <span id="liveHint">
                  {"Live preview. Type your name."}
                </span>
                <button type="button" id="authFlip">
                  {"Flip card"}
                </button>
              </div>
            </div>
          </div>
          <div>
            <h2 id="authHead">
              {"Your health. Our guardian."}
            </h2>
            <p id="authSub">
              {"Create a free account to continue exploring the cards and to design your own sample."}
            </p>
          </div>
        </div>
        <div className="auth-panel">
          <button className="x" id="authClose" type="button" aria-label="Close">
            {"×"}
          </button>
          <div className="gate-note" id="gateNote" role="status">
            {"Your 30-second preview has ended. Please register, or log in if you already have an account, to keep exploring."}
          </div>
          <div className="tabs" role="tablist" aria-label="Account">
            <button id="tabReg" role="tab" aria-selected="true" aria-controls="fReg" type="button">
              {"Register"}
            </button>
            <button id="tabLog" role="tab" aria-selected="false" aria-controls="fLog" tabIndex={-1} type="button">
              {"Log in"}
            </button>
          </div>
          <form id="fReg" role="tabpanel" aria-labelledby="tabReg" noValidate>
            <div>
              <h2 id="authTitle">
                {"Create your account"}
              </h2>
              <p className="sub2">
                {"It takes under a minute."}
              </p>
            </div>
            <div className="fld">
              <label htmlFor="rName">
                {"Full name"}
              </label>
              <input className="in" id="rName" autoComplete="name" maxLength={60} />
              <div className="err" id="rNameE" />
            </div>
            <div className="fld">
              <label htmlFor="rEmail">
                {"Email"}
              </label>
              <input className="in" id="rEmail" type="email" autoComplete="email" inputMode="email" autoCapitalize="off" spellCheck="false" placeholder="yourname@gmail.com" />
              <div className="err" id="rEmailE" />
            </div>
            <div className="fld">
              <label htmlFor="rPass">
                {"Password"}
              </label>
              <div className="pw">
                <input className="in" id="rPass" type="password" autoComplete="new-password" />
                <button type="button" data-show="rPass">
                  {"Show"}
                </button>
              </div>
              <div className="err" id="rPassE" />
            </div>
            <div className="fld">
              <label htmlFor="rPass2">
                {"Confirm password"}
              </label>
              <input className="in" id="rPass2" type="password" autoComplete="new-password" />
              <div className="err" id="rPass2E" />
            </div>
            <label className="chk">
              <input type="checkbox" id="rAgree" />
              <span>
                {"I agree to the Med Guardian terms and privacy policy."}
              </span>
            </label>
            <div className="err" id="rAgreeE" />
            <div className="form-msg" id="rMsg" role="alert" />
            <button className="btn btn-primary" id="rSubmit" type="submit">
              {"Create account"}
            </button>
            <p className="hint">
              {"Already registered? "}
              <a href="#login" style={{ color: "var(--blue)", fontWeight: "700" }}>
                {"Log in"}
              </a>
            </p>
          </form>
          <form id="fLog" role="tabpanel" aria-labelledby="tabLog" noValidate hidden>
            <div>
              <h2>
                {"Welcome back"}
              </h2>
              <p className="sub2">
                {"Log in to continue."}
              </p>
            </div>
            <div className="fld">
              <label htmlFor="lEmail">
                {"Email"}
              </label>
              <input className="in" id="lEmail" type="email" autoComplete="email" inputMode="email" autoCapitalize="off" spellCheck="false" placeholder="yourname@gmail.com" />
              <div className="err" id="lEmailE" />
            </div>
            <div className="fld">
              <label htmlFor="lPass">
                {"Password"}
              </label>
              <div className="pw">
                <input className="in" id="lPass" type="password" autoComplete="current-password" />
                <button type="button" data-show="lPass">
                  {"Show"}
                </button>
              </div>
              <div className="err" id="lPassE" />
              <button type="button" className="linkbtn" id="forgotBtn">
                {"Forgot password?"}
              </button>
            </div>
            <div className="form-msg" id="lMsg" role="alert" />
            <button className="btn btn-primary" id="lSubmit" type="submit">
              {"Log in"}
            </button>
            <p className="hint">
              {"New here? "}
              <a href="#register" style={{ color: "var(--blue)", fontWeight: "700" }}>
                {"Create an account"}
              </a>
            </p>
          </form>
          <form id="fForgot" aria-labelledby="fgT" noValidate hidden>
            <div>
              <h2 id="fgT">
                {"Reset your password"}
              </h2>
              <p className="sub2">
                {"Enter your account email and choose a new password."}
              </p>
            </div>
            <div className="fld">
              <label htmlFor="fEmail">
                {"Email"}
              </label>
              <input className="in" id="fEmail" type="email" autoComplete="email" inputMode="email" autoCapitalize="off" spellCheck="false" placeholder="yourname@gmail.com" />
              <div className="err" id="fEmailE" />
            </div>
            <div className="fld">
              <label htmlFor="fPass">
                {"New password"}
              </label>
              <div className="pw">
                <input className="in" id="fPass" type="password" autoComplete="new-password" />
                <button type="button" data-show="fPass">
                  {"Show"}
                </button>
              </div>
              <div className="err" id="fPassE" />
            </div>
            <div className="fld">
              <label htmlFor="fPass2">
                {"Confirm new password"}
              </label>
              <input className="in" id="fPass2" type="password" autoComplete="new-password" />
              <div className="err" id="fPass2E" />
            </div>
            <div className="form-msg" id="fMsg" role="alert" />
            <button className="btn btn-primary" type="submit">
              {"Reset password"}
            </button>
            <p className="hint">
              <a href="#login" id="fBack" style={{ color: "var(--blue)", fontWeight: "700" }}>
                {"Back to log in"}
              </a>
            </p>
          </form>
          <p className="demo-note">
            {`Connected to Med Guardian Spring Boot backend (${API_BASE_URL}).`}
          </p>
        </div>
      </div>
    </>
  )
}
