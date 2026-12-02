/*
 * Purpose: Displays the site title and links used to navigate between pages.
 */
import { NavLink } from "react-router-dom";
import { HeartPulse } from "lucide-react";

function Navbar() {
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <NavLink to="/" className="brand" aria-label="Nursing Technology home">
          <span className="brand-icon"><HeartPulse size={23} /></span>
          <span>The Evolution of <strong>Nursing Technology</strong></span>
        </NavLink>
        <nav aria-label="Main navigation" className="main-nav">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/inventions">Inventions</NavLink>
          <NavLink to="/future">The Future</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;