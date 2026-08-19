export const TODAS = 'todas'

const SearchBar = ({ busqueda, onBuscar, serie, onCambiarSerie, series, orden, onCambiarOrden, resultados }) => {
  return (
    <section className="buscador">
      <div className="buscador__campo">
        <label className="buscador__label" htmlFor="busqueda">
          Designación o título
        </label>
        <input
          id="busqueda"
          className="buscador__input"
          type="search"
          value={busqueda}
          onChange={(evento) => onBuscar(evento.target.value)}
          placeholder="SCP-173, estatua, keter…"
          autoComplete="off"
        />
      </div>

      <div className="buscador__campo buscador__campo--angosto">
        <label className="buscador__label" htmlFor="serie">
          Serie
        </label>
        <select
          id="serie"
          className="buscador__input"
          value={serie}
          onChange={(evento) => onCambiarSerie(evento.target.value)}
        >
          {/* Opción por defecto: buscar en todo el archivo, no en una sola serie */}
          <option value={TODAS}>Todas las series</option>
          {series.map((nombreSerie) => (
            <option key={nombreSerie} value={nombreSerie}>
              {nombreSerie}
            </option>
          ))}
        </select>
      </div>

      <div className="buscador__campo buscador__campo--angosto">
        <label className="buscador__label" htmlFor="orden">
          Orden
        </label>
        <select
          id="orden"
          className="buscador__input"
          value={orden}
          onChange={(evento) => onCambiarOrden(evento.target.value)}
        >
          <option value="asc">Número ascendente</option>
          <option value="desc">Número descendente</option>
        </select>
      </div>

      <p className="buscador__resultado">
        <strong>{resultados}</strong> expedientes
      </p>
    </section>
  )
}

export default SearchBar
