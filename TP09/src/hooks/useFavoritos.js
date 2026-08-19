import { useEffect, useState } from 'react'

/*
  Hook propio que encapsula toda la lógica de favoritos.
  Lo hicimos aparte para que App no se llene de código de localStorage.

  Devuelve: la lista, una función para agregar/quitar y una para consultar.
*/

const CLAVE_STORAGE = 'scp-favoritos'

// Lectura inicial. Va dentro de una función para usarla como estado inicial "perezoso":
// React la ejecuta una sola vez, en el primer render, y no en cada re-render.
const leerFavoritosGuardados = () => {
  try {
    const guardado = localStorage.getItem(CLAVE_STORAGE)
    if (!guardado) return []
    const parseado = JSON.parse(guardado)
    return Array.isArray(parseado) ? parseado : []
  } catch (error) {
    // Si alguien tocó el localStorage a mano y quedó un JSON roto, arrancamos vacíos.
    console.warn('No se pudieron leer los favoritos guardados:', error)
    return []
  }
}

export const useFavoritos = () => {
  const [favoritos, setFavoritos] = useState(leerFavoritosGuardados)

  // Cada vez que cambia la lista, la persistimos.
  // Así no tenemos que acordarnos de guardar en cada botón.
  useEffect(() => {
    try {
      localStorage.setItem(CLAVE_STORAGE, JSON.stringify(favoritos))
    } catch (error) {
      console.warn('No se pudieron guardar los favoritos:', error)
    }
  }, [favoritos])

  const esFavorito = (id) => favoritos.some((favorito) => favorito.id === id)

  // Un solo handler para agregar y quitar: evita duplicados por definición,
  // porque si ya está lo saca en lugar de volver a agregarlo.
  const alternarFavorito = (item) => {
    setFavoritos((actuales) => {
      const yaEsta = actuales.some((favorito) => favorito.id === item.id)
      if (yaEsta) {
        return actuales.filter((favorito) => favorito.id !== item.id)
      }
      // Spread operator: creamos un array nuevo en lugar de mutar el anterior.
      return [...actuales, item]
    })
  }

  const vaciarFavoritos = () => setFavoritos([])

  return { favoritos, esFavorito, alternarFavorito, vaciarFavoritos }
}
