import { NavLink, Outlet, Link } from 'react-router-dom';
import SnowField from './SnowField';

export default function Layout() {
  return (
    <div className="app">
      <SnowField />
      <header className="header">
        <Link to="/" className="logo" aria-label="remix me, accueil">
          <span className="logo-symbol">r<span>.</span></span>
          <span className="logo-word">remix me</span>
        </Link>
        <nav aria-label="Navigation principale">
          <NavLink to="/" end>Découvrir</NavLink>
          <NavLink to="/enregistrer">Studio <span className="nav-live" /></NavLink>
        </nav>
        <Link to="/enregistrer" className="header-cta">Créer un remix <span>↗</span></Link>
      </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <Link to="/" className="footer-brand">remix me<span>✳</span></Link>
        <p>Ta voix. Ton univers. Ton premier take.</p>
        <span className="footer-note">FAIT POUR FAIRE DU BRUIT · V1</span>
      </footer>
    </div>
  );
}
