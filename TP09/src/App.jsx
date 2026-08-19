import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Favorites from './pages/Favorites'
import Detail from './pages/Detail'
import { useFavoritos } from './hooks/useFavoritos'

const App = () => {
  const { favoritos, esFavorito, alternarFavorito, vaciarFavoritos } = useFavoritos()

  return (
    <BrowserRouter>
      <div className="app">
        <Header cantidadFavoritos={favoritos.length} />

        <main className="contenido">
          <Routes>
            <Route
              path="/"
              element={<Home esFavorito={esFavorito} onAlternarFavorito={alternarFavorito} />}
            />
            <Route
              path="/favoritos"
              element={
                <Favorites
                  favoritos={favoritos}
                  esFavorito={esFavorito}
                  onAlternarFavorito={alternarFavorito}
                  onVaciar={vaciarFavoritos}
                />
              }
            />
            <Route
              path="/detalle/:id"
              element={<Detail esFavorito={esFavorito} onAlternarFavorito={alternarFavorito} />}
            />
          </Routes>
        </main>

        <footer className="pie">
          <p>
            Datos: SCP Data API · Contenido del SCP Wiki bajo licencia CC BY-SA 3.0
          </p>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
