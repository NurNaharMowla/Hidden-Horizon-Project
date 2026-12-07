
function Navbar({ go }) {
  return (
    <header className="navbar">
      <div className="logo" onClick={() => go("Home")}>
        HiddenHorizon
      </div>

      <nav>
        {["Home", "Explore", "Community", "Map", "About"].map(item => (
          <button
            key={item}
            onClick={() =>
              go(
                item === "Map"
                  ? "Explore"
                  : item === "About"
                  ? "Home"
                  : item
              )
            }
          >
            {item}
          </button>
        ))}
      </nav>

      <div className="nav-actions">
        <button className="signin" onClick={() => go("Login")}>
          Sign in
        </button>

        <button className="profile" onClick={() => go("Login")}>
          👤
        </button>
      </div>
    </header>
  );
}

export default Navbar;
