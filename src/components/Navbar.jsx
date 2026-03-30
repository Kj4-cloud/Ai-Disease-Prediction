import { NavLink, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="navbar" id="main-nav">
      <div className="navbar__inner">
        <NavLink to="/" className="navbar__brand">AegisAI</NavLink>

        <div className="navbar__links">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `navbar__link ${isActive ? 'navbar__link--active' : ''}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/assess"
            className={({ isActive }) =>
              `navbar__link ${isActive ? 'navbar__link--active' : ''}`
            }
          >
            Check Risk
          </NavLink>
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `navbar__link ${isActive ? 'navbar__link--active' : ''}`
            }
          >
            Dashboard
          </NavLink>
          <a href="#about" className="navbar__link">About</a>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            className="navbar__cta"
            id="nav-sign-in"
            onClick={() => navigate('/login')}
          >
            Sign In
          </button>
          <button className="navbar__mobile-toggle" aria-label="Menu">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
