export function NavBar() {
  return (
    <nav className="navbar">
      <ul className="navbar-menu">
        <li className="navbar-item">
          <a href="/">Montacargas</a>
        </li>
        <li className="navbar-item">
          <a href="/">Servicios</a>
        </li>
        <li className="navbar-item">
          <a href="/about">Sobre nosotros</a>
        </li>
        <li className="navbar-item">
          <a href="/contact">Contacto</a>
        </li>
      </ul>
    </nav>
  );
}
