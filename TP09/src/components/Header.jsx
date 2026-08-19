import { NavLink } from 'react-router-dom'

const Header = ({ cantidadFavoritos }) => {
  return (
    <header className="header">
      <div className="header__marca">
        <span className="header__sigla">SCP</span>
        <div>
          <h1 className="header__titulo">Archivo de contención</h1>
          <p className="header__bajada">Explorador del catálogo de la Fundación</p>
        </div>
      </div>

      <nav className="header__nav">
        <NavLink to="/" className="nav-link" end>
          Inicio
        </NavLink>
        <NavLink to="/favoritos" className="nav-link">
          Favoritos
          <span className="nav-link__contador">{cantidadFavoritos}</span>
        </NavLink>
      </nav>
    </header>
  )
}

export default Header
