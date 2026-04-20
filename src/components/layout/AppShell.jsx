import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Inicio' },
  { to: '/products', label: 'Productos' },
  { to: '/providers', label: 'Proveedores' },
  { to: '/users', label: 'Usuarios' },
  { to: '/sales', label: 'Ventas' }
];

function AppShell({ children }) {
  return (
    <div className="app-shell">
      <div className="app-background" />
      <nav className="navbar navbar-expand-lg navbar-dark app-navbar">
        <div className="container">
          <div className="d-flex align-items-center gap-3">
            <div className="brand-mark">MS</div>
            <div>
              <NavLink className="navbar-brand fw-semibold mb-0" to="/">
                Supermarket SPA
              </NavLink>
              <div className="navbar-caption">Gestion integral del supermercado MarketSoft</div>
            </div>
          </div>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#main-navbar"
            aria-controls="main-navbar"
            aria-expanded="false"
            aria-label="Alternar navegacion"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="main-navbar">
            <div className="navbar-nav ms-auto nav-pills-shell">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `nav-link nav-chip ${isActive ? 'active fw-semibold' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      </nav>
      <main className="py-4 py-lg-5">
        <div className="container">{children}</div>
      </main>
    </div>
  );
}

export default AppShell;
