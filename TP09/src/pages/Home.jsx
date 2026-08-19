import { useEffect, useState } from 'react'
import { obtenerItems } from '../services/api'
import SearchBar, { TODAS } from '../components/SearchBar'
import ItemList from '../components/ItemList'
import Aviso from '../components/Aviso'

const TAMANIO_PAGINA = 24

const Home = ({ esFavorito, onAlternarFavorito }) => {
  const [items, setItems] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [busqueda, setBusqueda] = useState('')
  const [serie, setSerie] = useState(TODAS)
  const [orden, setOrden] = useState('asc')
  const [visibles, setVisibles] = useState(TAMANIO_PAGINA)

  useEffect(() => {
    let activo = true

    const traerDatos = async () => {
      try {
        setCargando(true)
        setError(null)
        const datos = await obtenerItems()
        if (!activo) return
        setItems(datos)
      } catch (fallo) {
        if (!activo) return
        console.error('Error al consultar la SCP Data API:', fallo)
        setError('No fue posible obtener la información.')
      } finally {
        if (activo) setCargando(false)
      }
    }

    traerDatos()

    return () => {
      activo = false
    }
  }, [])

  useEffect(() => {
    setVisibles(TAMANIO_PAGINA)
  }, [busqueda, serie, orden])

  const series = [...new Set(items.map((item) => item.serie))].sort()

  const texto = busqueda.trim().toLowerCase()

  const filtrados = items
    .filter((item) => serie === TODAS || item.serie === serie)
    .filter((item) => {
      if (texto === '') return true
      return (
        item.codigo.toLowerCase().includes(texto) ||
        item.titulo.toLowerCase().includes(texto) ||
        item.creador.toLowerCase().includes(texto) ||
        item.tags.some((tag) => tag.includes(texto))
      )
    })

  const ordenados = [...filtrados].sort((a, b) =>
    orden === 'asc' ? a.numero - b.numero : b.numero - a.numero
  )

  const aMostrar = ordenados.slice(0, visibles)

  if (cargando) {
    return (
      <Aviso
        tipo="carga"
        titulo="Cargando información…"
        detalle="La primera consulta descarga el índice completo del archivo. Puede tardar unos segundos."
      />
    )
  }

  if (error) {
    return (
      <Aviso
        tipo="error"
        titulo={error}
        detalle="Revisá tu conexión y volvé a intentar."
        accion={
          <button type="button" className="boton boton--primario" onClick={() => window.location.reload()}>
            Reintentar
          </button>
        }
      />
    )
  }

  return (
    <>
      <SearchBar
        busqueda={busqueda}
        onBuscar={setBusqueda}
        serie={serie}
        onCambiarSerie={setSerie}
        series={series}
        orden={orden}
        onCambiarOrden={setOrden}
        resultados={filtrados.length}
      />

      {filtrados.length === 0 ? (
        <Aviso
          titulo="No encontramos resultados."
          detalle={
            serie === TODAS
              ? `Ningún expediente del archivo coincide con "${busqueda}".`
              : `Ningún expediente de ${serie} coincide con "${busqueda}". Probá buscando en todas las series.`
          }
        />
      ) : (
        <>
          <ItemList items={aMostrar} esFavorito={esFavorito} onAlternarFavorito={onAlternarFavorito} />

          {visibles < ordenados.length && (
            <div className="cargar-mas">
              <button
                type="button"
                className="boton boton--secundario"
                onClick={() => setVisibles((actual) => actual + TAMANIO_PAGINA)}
              >
                Mostrar más expedientes
              </button>
            </div>
          )}
        </>
      )}
    </>
  )
}

export default Home