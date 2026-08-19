import { Link } from 'react-router-dom'

const ItemCard = ({ item, esFavorito, onAlternarFavorito }) => {
  const { codigo, titulo, imagen, serie, rating, tags, creador } = item

  return (
    <article className="tarjeta">
      <div className="tarjeta__imagen">
        {imagen ? (
          <img src={imagen} alt={`Registro fotográfico de ${codigo}`} loading="lazy" />
        ) : (
          <span className="tarjeta__sinimagen">Sin registro visual</span>
        )}
        <span className="tarjeta__codigo">{codigo}</span>
      </div>

      <div className="tarjeta__cuerpo">
        <h3 className="tarjeta__titulo">{titulo}</h3>

        <dl className="tarjeta__datos">
          <div>
            <dt>Serie</dt>
            <dd>{serie}</dd>
          </div>
          <div>
            <dt>Valoración</dt>
            <dd>{rating > 0 ? `+${rating}` : rating}</dd>
          </div>
          <div className="tarjeta__datos-ancho">
            <dt>Autoría</dt>
            <dd>{creador}</dd>
          </div>
        </dl>

        {tags.length > 0 && (
          <ul className="tarjeta__tags">
            {tags.slice(0, 3).map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}

        <div className="tarjeta__acciones">
          <Link className="boton boton--secundario" to={`/detalle/${item.id}`}>
            Ver expediente
          </Link>
          <button
            type="button"
            className={`boton ${esFavorito ? 'boton--activo' : 'boton--primario'}`}
            onClick={() => onAlternarFavorito(item)}
          >
            {esFavorito ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          </button>
        </div>
      </div>
    </article>
  )
}

export default ItemCard