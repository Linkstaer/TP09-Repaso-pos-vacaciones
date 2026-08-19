import axios from 'axios'

const BASE_URL = 'https://scp-data.tedivm.com/data/scp'

const clienteScp = axios.create({
  baseURL: BASE_URL,
  timeout: 90000,
})

let cacheItems = null

const obtenerPrimeraImagen = (images) => {
  if (!Array.isArray(images) || images.length === 0) return null
  const primera = images[0]
  if (typeof primera === 'string') return primera
  return primera?.url ?? null
}

const tituloLegible = (link) =>
  link
    .split('-')
    .map((parte) => parte.charAt(0).toUpperCase() + parte.slice(1))
    .join(' ')

const adaptarItem = (crudo) => {
  const { link, title, scp, scp_number, series, rating, tags, images, created_at, creator, url, content_file } = crudo

  return {
    id: link,
    codigo: scp ?? `SCP-${scp_number}`,
    numero: Number(scp_number),
    titulo: !link.startsWith('scp-') ? tituloLegible(link) : title || scp || link,
    imagen: obtenerPrimeraImagen(images),
    serie: series ?? 'sin-serie',
    rating: typeof rating === 'number' ? rating : 0,
    tags: Array.isArray(tags) ? tags : [],
    creador: creator || 'autor desconocido',
    fecha: created_at ?? null,
    url: url || `https://scp-wiki.wikidot.com/${link}`,
    archivoContenido: content_file ?? null,
  }
}

export const obtenerItems = async () => {
  if (cacheItems) return cacheItems
  const { data } = await clienteScp.get('/items/index.json')
  cacheItems = Object.values(data)
    .filter((item) => item?.scp_number != null)
    .map(adaptarItem)
    .sort((a, b) => a.numero - b.numero)

  return cacheItems
}
export const obtenerItemPorId = async (id) => {
  const items = await obtenerItems()
  return items.find((item) => item.id === id) ?? null
}
export const obtenerSeries = async () => {
  const items = await obtenerItems()
  const series = new Set(items.map((item) => item.serie))
  return [...series].sort()
}

let cacheIndiceContenidos = null
const cacheContenidos = new Map()

const obtenerIndiceContenidos = async () => {
  if (!cacheIndiceContenidos) {
    const { data } = await clienteScp.get('/items/content_index.json')
    cacheIndiceContenidos = data
  }
  return cacheIndiceContenidos
}

export const obtenerContenido = async (item) => {
  if (!item) return null

  const indice = await obtenerIndiceContenidos()

  const archivo = item.archivoContenido || indice[item.serie]

  if (!archivo) {
    console.warn(
      `No hay archivo de contenido para la serie "${item.serie}". Series disponibles:`,
      Object.keys(indice)
    )
    return null
  }

  let porSerie = cacheContenidos.get(archivo)

  if (!porSerie) {
    const { data } = await clienteScp.get(`/items/${archivo}`, { timeout: 180000 })
    porSerie = data
    cacheContenidos.set(archivo, porSerie)
  }

  const posiblesClaves = [item.codigo, item.codigo?.toUpperCase(), item.id, item.id?.toUpperCase()]
  let registro = posiblesClaves.map((clave) => clave && porSerie[clave]).find(Boolean)

  if (registro && registro.link !== item.id) {
    registro = Object.values(porSerie).find((fila) => fila?.link === item.id) ?? null
  }

  if (!registro) {
    console.warn(
      `El archivo ${archivo} no tiene ninguna de estas claves:`,
      posiblesClaves,
      'Primeras claves del archivo:',
      Object.keys(porSerie).slice(0, 5)
    )
    return null
  }
  return {
    contenido: registro.raw_content ?? null,
    fuente: registro.raw_source ?? '',
  }
}
