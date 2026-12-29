import BookingVideo from '../widgets/BookingVideo.jsx'

export default function Builder() {
  return (
    <>
      <section className="builder" id="builder" aria-labelledby="buildT">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="eyebrow" data-reveal="">
                {"Create your own"}
              </div>
              <h2 id="buildT" data-lines="">
                {"Design a sample card with your name on it."}
              </h2>
            </div>
            <p data-lines="" style={{ "--base": "200ms" }}>
              {"Pick a type and a finish, add your name and see it live. This is a sample for you to try, not an issued card."}
            </p>
          </div>
          <div className="build-grid">
            <div className="bcol">
              <form className="form-card" id="builderForm" noValidate aria-label="Card builder" data-reveal="">
                <div className="fld">
                  <label htmlFor="bName">
                    {"Name on the card"}
                  </label>
                  <input className="in" id="bName" maxLength={26} placeholder="e.g. Keerthi Varman" autoComplete="name" />
                </div>
                <div className="fld">
                  <span className="l" id="typeL">
                    {"Card type"}
                  </span>
                  <div className="seg" role="radiogroup" aria-labelledby="typeL">
                    <label>
                      <input type="radio" name="ctype" value="barcode" defaultChecked />
                      <span>
                        {"Barcode"}
                      </span>
                    </label>
                    <label>
                      <input type="radio" name="ctype" value="qr" />
                      <span>
                        {"QR"}
                      </span>
                    </label>
                    <label>
                      <input type="radio" name="ctype" value="nfc" />
                      <span>
                        {"NFC"}
                      </span>
                    </label>
                    <label>
                      <input type="radio" name="ctype" value="health" />
                      <span>
                        {"Health ID"}
                      </span>
                    </label>
                  </div>
                </div>
                <div className="fld">
                  <span className="l" id="finL">
                    {"Finish"}
                  </span>
                  <div className="fin" role="radiogroup" aria-labelledby="finL">
                    <label>
                      <input type="radio" name="cfin" value="blue" defaultChecked />
                      <span>
                        <i style={{ background: "linear-gradient(135deg,#10204f,#2f7bff)" }} />
                        {"Midnight blue"}
                      </span>
                    </label>
                    <label>
                      <input type="radio" name="cfin" value="gold" />
                      <span>
                        <i style={{ background: "linear-gradient(135deg,#111,#d4ae5c)" }} />
                        {"Black & gold"}
                      </span>
                    </label>
                    <label>
                      <input type="radio" name="cfin" value="pearl" />
                      <span>
                        <i style={{ background: "linear-gradient(135deg,#fff,#b9c8f0)" }} />
                        {"Pearl & navy"}
                      </span>
                    </label>
                  </div>
                </div>
                <div className="fld">
                  <label htmlFor="bNum">
                    {"Sample card number"}
                  </label>
                  <div className="row">
                    <input className="in" id="bNum" inputMode="numeric" maxLength={19} aria-describedby="numHint" />
                    <button className="btn btn-line" id="shuffle" type="button">
                      {"New number"}
                    </button>
                  </div>
                  <p className="hint" id="numHint">
                    {"A random sample number. Real numbers are issued by Med Guardian."}
                  </p>
                </div>
                <div className="row">
                  <button className="btn btn-dark" id="saveBtn" type="submit">
                    {"Save my sample"}
                  </button>
                  <button className="btn btn-line" id="resetBtn" type="button">
                    {"Reset"}
                  </button>
                </div>
                <p className="hint" id="saveHint">
                  {"Saved designs stay in this browser only."}
                </p>
              </form>
              <BookingVideo />
              <form className="form-card" id="bookForm" noValidate aria-labelledby="bookT" data-reveal="">
                <div>
                  <h3 id="bookT" style={{ fontSize: "24px", marginTop: "8px" }}>
                    {"Book this card"}
                  </h3>
                  <p className="hint" style={{ marginTop: "6px" }}>
                    {"Your design above is attached to this booking. Fill in your details, then review everything before you confirm."}
                  </p>
                </div>
                <div className="bk2">
                  <div className="fld">
                    <label htmlFor="kName">
                      {"Full name"}
                    </label>
                    <input className="in" id="kName" autoComplete="name" maxLength={80} />
                    <div className="err" id="kNameE" />
                  </div>
                  <div className="fld">
                    <label htmlFor="kPhone">
                      {"Mobile number (WhatsApp)"}
                    </label>
                    <input className="in" id="kPhone" type="tel" inputMode="numeric" autoComplete="tel" maxLength={10} placeholder="10-digit WhatsApp mobile number" />
                    <div className="err" id="kPhoneE" />
                  </div>
                </div>
                <div className="bk2">
                  <div className="fld">
                    <label htmlFor="kHosp1">
                      {"Primary hospital nearby"}
                    </label>
                    <input className="in" id="kHosp1" maxLength={100} placeholder="Type hospital name" />
                    <div className="err" id="kHosp1E" />
                  </div>
                  <div className="fld">
                    <label htmlFor="kHosp2">
                      {"Second hospital (optional)"}
                    </label>
                    <input className="in" id="kHosp2" maxLength={100} placeholder="Type hospital name" />
                    <div className="err" id="kHosp2E" />
                  </div>
                </div>
                <div className="bk2">
                  <div className="fld">
                    <label htmlFor="kEmail">
                      {"Email"}
                    </label>
                    <input className="in" id="kEmail" type="email" autoComplete="email" />
                    <div className="err" id="kEmailE" />
                  </div>
                  <div className="fld">
                    <label htmlFor="kDob">
                      {"Date of birth"}
                    </label>
                    <input className="in" id="kDob" type="date" />
                    <div className="err" id="kDobE" />
                  </div>
                </div>
                <div className="fld">
                  <label htmlFor="kAddr">
                    {"Delivery address"}
                  </label>
                  <textarea className="in" id="kAddr" maxLength={300} rows={3} autoComplete="street-address" placeholder="House no., street, area" />
                  <div className="err" id="kAddrE" />
                </div>
                <div className="bk3">
                  <div className="fld">
                    <label htmlFor="kCity">
                      {"City"}
                    </label>
                    <input className="in" id="kCity" autoComplete="address-level2" maxLength={60} />
                    <div className="err" id="kCityE" />
                  </div>
                  <div className="fld">
                    <label htmlFor="kState">
                      {"State"}
                    </label>
                    <input className="in" id="kState" autoComplete="address-level1" maxLength={60} />
                    <div className="err" id="kStateE" />
                  </div>
                  <div className="fld">
                    <label htmlFor="kPin">
                      {"PIN code"}
                    </label>
                    <input className="in" id="kPin" inputMode="numeric" autoComplete="postal-code" maxLength={6} />
                    <div className="err" id="kPinE" />
                  </div>
                </div>
                <div className="fld">
                  <label htmlFor="kQty">
                    {"Number of cards"}
                  </label>
                  <select className="in" id="kQty">
                    <option>
                      {"1"}
                    </option>
                    <option>
                      {"2"}
                    </option>
                    <option>
                      {"3"}
                    </option>
                    <option>
                      {"4"}
                    </option>
                    <option>
                      {"5"}
                    </option>
                  </select>
                </div>
                <div className="hp" aria-hidden="true">
                  <label>
                    {"Leave this empty"}
                    <input id="kHp" tabIndex={-1} autoComplete="off" />
                  </label>
                </div>
                <div className="form-msg" id="kMsg" role="status" />
                <button className="btn btn-primary" id="kReview" type="submit" style={{ justifySelf: "start" }}>
                  {"Review my booking →"}
                </button>
                <p className="hint">
                  {"Please do not include medical information here."}
                </p>
              </form>
            </div>
            <div className="preview">
              <div className="sample-flag">
                {"Sample only"}
              </div>
              <div id="builderCard" />
              <div className="btns">
                <button className="btn btn-ghost" id="bFlip" type="button">
                  {"Flip card"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
