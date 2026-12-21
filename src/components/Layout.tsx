import { NavLink, Outlet } from 'react-router-dom';
import SnowField from './SnowField';

export default function Layout() {
  return (
    <div className="app">
      <SnowField />
      <header className="header">
        <NavLink to="/" className="logo">
          remix me<span>✦</span>
        </NavLink>
        <nav>
          <NavLink to="/" end>Accueil</NavLink>
          <NavLink to="/enregistrer">Enregistrer</NavLink>
          <NavLink to="/resultat">Résultat</NavLink>
        </nav>
      </header>
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
