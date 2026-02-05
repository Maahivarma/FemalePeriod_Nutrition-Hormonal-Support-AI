/**
 * Header Component
 * Displays the FemCare AI brand and tagline
 */
function Header({ children }) {
  return (
    <header className="header">
      {/* Brand section */}
      <div className="header__brand">
        <h1 className="header__logo">
          Fem<span>Care</span> AI
        </h1>
        <p className="header__tagline">
          Your body. Your rhythm. Your care.
        </p>
      </div>

      {/* Slot for persona switcher or other controls */}
      {children}
    </header>
  );
}

export default Header;
