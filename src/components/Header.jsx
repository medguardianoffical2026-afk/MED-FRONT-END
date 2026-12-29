export default function Header() {
  return (
    <>
      <header className="top">
        <div className="wrap nav">
          <a href="#home" aria-label="Med Guardian home">
            <span className="logo navy" style={{ height: "38px" }} role="img" aria-label="Med Guardian" />
          </a>
          <nav className="nav-links" id="navLinks" aria-label="Main">
            <a href="#about">
              {"About"}
            </a>
            <a href="#cards">
              {"Our cards"}
            </a>
            <a href="#ecosystem">
              {"Ecosystem"}
            </a>
            <a href="#how">
              {"How it works"}
            </a>
            <a href="#emergency">
              {"Emergency Link"}
            </a>
            <a href="#security">
              {"Security"}
            </a>
            <a href="#builder">
              {"Create yours"}
            </a>
            <a href="#bookForm">
              {"Book a card"}
            </a>
            <a href="#contact">
              {"Contact"}
            </a>
            <button className="nav-del" id="delOpenM" type="button">
              {"Delete account"}
            </button>
          </nav>
          <div className="nav-act">
            <div className="who" id="who">
              <b id="whoIni" aria-hidden="true">
                {"M"}
              </b>
              <span id="whoName" />
              <button className="btn btn-line" id="logoutBtn" type="button">
                {"Log out"}
              </button>
              <button className="btn btn-line del-link" id="delOpen" type="button">
                {"Delete account"}
              </button>
            </div>
            <a className="btn btn-line when-out" href="#login">
              {"Log in"}
            </a>
            <a className="btn btn-primary when-out" href="#register">
              {"Register"}
            </a>
            <button className="hamb" id="hamb" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="navLinks">
              {"☰"}
            </button>
          </div>
        </div>
      </header>
    </>
  )
}
