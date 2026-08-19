import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { obtenerContenido, obtenerItemPorId } from '../services/api'
import { limpiarContenido } from '../utils/limpiarContenido'
import Aviso from '../components/Aviso'

const Detail = ({ esFavorito, onAlternarFavorito }) => {
  const { id } = useParams()

  const [item, setItem] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  const [informe, setInforme] = useState('')
  const [cargandoInforme, setCargandoInforme] = useState(false)
  const [errorInforme, setErrorInforme] = useState(null)

  useEffect(() => {
    let activo = true

    const buscar = async () => {
      try {
        setCargando(true)
        setError(null)
        const encontrado = await obtenerItemPorId(id)
        if (activo) setItem(encontrado)
      } catch (fallo) {
        console.error('Error al buscar el expediente:', fallo)
        if (activo) setError('No fue posible obtener la información.')
      } finally {
        if (activo) setCargando(false)
      }
    }

    buscar()

    return () => {
      activo = false
    }
  }, [id])

  useEffect(() => {
    if (!item) return undefined

    let activo = true

    const traerInforme = async () => {
      try {
        setCargandoInforme(true)
        setErrorInforme(null)
        setInforme('')

        const crudo = await obtenerContenido(item)
        if (!activo) return

        setInforme(limpiarContenido(crudo))
      } catch (fallo) {
        console.error('Error al obtener el informe:', fallo)
        if (activo) setErrorInforme('No fue posible obtener el informe.')
      } finally {
        if (activo) setCargandoInforme(false)
      }
    }

    traerInforme()

    return () => {
      activo = false
    }
  }, [item])

  if (cargando) return <Aviso tipo="carga" titulo="Cargando información…" />
  if (error) return <Aviso tipo="error" titulo={error} />
  if (!item) {
    return (
      <Aviso
        titulo="Expediente inexistente."
        detalle={`No hay ningún registro con el identificador "${id}".`}
        accion={
          <Link className="boton boton--primario" to="/">
            Volver al listado
          </Link>
        }
      />
    )
  }

  const { codigo, titulo, imagen, serie, rating, tags, creador, fecha, url } = item
  const favorito = esFavorito(item.id)

  return (
    <article className="detalle">
      <Link className="detalle__volver" to="/">
        ← Volver al listado
      </Link>

      <header className="detalle__encabezado">
        <p className="detalle__codigo">{codigo}</p>
        <h2 className="detalle__titulo">{titulo}</h2>
      </header>

      <div className="detalle__contenido">
        <div className="detalle__imagen">
          {imagen ? (
            <img src={imagen} alt={`Registro fotográfico de ${codigo}`} />
          ) : (
            <span className="tarjeta__sinimagen">Sin registro visual</span>
          )}
        </div>

        <dl className="detalle__ficha">
          <div>
            <dt>Serie</dt>
            <dd>{serie}</dd>
          </div>
          <div>
            <dt>Valoración</dt>
            <dd>{rating > 0 ? `+${rating}` : rating}</dd>
          </div>
          <div>
            <dt>Autoría</dt>
            <dd>{creador}</dd>
          </div>
          <div>
            <dt>Alta en el archivo</dt>
            <dd>{fecha ? fecha.split('T')[0] : 'sin dato'}</dd>
          </div>
          <div className="detalle__ficha-ancho">
            <dt>Etiquetas</dt>
            <dd>{tags.length > 0 ? tags.join(' · ') : 'sin etiquetas'}</dd>
          </div>
        </dl>
      </div>

      <section className="informe">
        <p className="informe__banda">Documento — se requiere autorización de nivel 0</p>

        {cargandoInforme && (
          <p className="informe__estado informe__estado--carga">
            Recuperando el documento… La primera consulta de cada serie descarga el archivo completo.
          </p>
        )}

        {errorInforme && <p className="informe__estado informe__estado--error">{errorInforme}</p>}

        {!cargandoInforme && !errorInforme && !informe && (
          <p className="informe__estado">
            El archivo no guarda el texto de este expediente. Es lo que pasa con las propuestas SCP-001,
            de las que la API conserva una sola.{' '}
            <a href={url} target="_blank" rel="noreferrer">
              Leerlo en el SCP Wiki
            </a>
          </p>
        )}

        {informe && (
          <div className="informe__cuerpo" dangerouslySetInnerHTML={{ __html: informe }} />
        )}
      </section>

      <div className="detalle__acciones">
        <button
          type="button"
          className={`boton ${favorito ? 'boton--activo' : 'boton--primario'}`}
          onClick={() => onAlternarFavorito(item)}
        >
          {favorito ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        </button>
        <a className="boton boton--secundario" href={url} target="_blank" rel="noreferrer">
          Ver en el SCP Wiki
        </a>
      </div>
    </article>
  )
}

export default Detail
