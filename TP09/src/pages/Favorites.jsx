import { Link } from 'react-router-dom'
import ItemList from '../components/ItemList'
import Aviso from '../components/Aviso'

const Favorites = ({ favoritos, esFavorito, onAlternarFavorito, onVaciar }) => {
  if (favoritos.length === 0) {
    return (
      <Aviso
        titulo="Todavía no guardaste ningún expediente."
        detalle="Agregá elementos desde el listado y van a quedar acá, incluso si cerrás el navegador."
        accion={
          <Link className="boton boton--primario" to="/">
            Ir al listado
          </Link>
        }
      />
    )
  }

  return (
    <>
      <section className="barra-favoritos">
        <p>
          <strong>{favoritos.length}</strong> {favoritos.length === 1 ? 'expediente guardado' : 'expedientes guardados'}
        </p>
        <button type="button" className="boton boton--secundario" onClick={onVaciar}>
          Vaciar la lista
        </button>
      </section>

      <ItemList items={favoritos} esFavorito={esFavorito} onAlternarFavorito={onAlternarFavorito} />
    </>
  )
}

export default Favorites
