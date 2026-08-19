const DOMINIO_WIKI = 'https://scp-wiki.wikidot.com'
const SELECTORES_A_BORRAR = [
  'script',
  'style',
  'object',
  'embed',
  '.page-rate-widget-box',
  '.licensebox',
  '.rate-box-with-credit-button',
  '.creditRate',
  '.footer-wikiwalk-nav',
  '.info-container',
  '#u-credit-view',
  '.authorlink-wrapper',
  '.modalbox',
  '.collapsible-block-folded',
  '.collapsible-block-unfolded-link',
]
const extraerAudios = (fuente) => {
  if (!fuente) return []
  const patron = /https?:\/\/[^\s\]|"')]+\.(?:mp3|wav|ogg|m4a)/gi
  return [...new Set(fuente.match(patron) ?? [])]
}

const reemplazarReproductores = (documento, audios) => {
  const iframes = [...documento.querySelectorAll('iframe')]

  iframes.forEach((iframe, indice) => {
    const url = audios[indice]

    if (!url) {
      iframe.remove()
      return
    }

    const reproductor = documento.createElement('audio')
    reproductor.setAttribute('controls', '')
    reproductor.setAttribute('preload', 'metadata')
    reproductor.setAttribute('src', url)
    reproductor.className = 'informe__audio'

    iframe.replaceWith(reproductor)
  })
}

export const limpiarContenido = (datos) => {
  const html = typeof datos === 'string' ? datos : datos?.contenido
  const fuente = typeof datos === 'string' ? '' : (datos?.fuente ?? '')

  if (!html) return ''

  const documento = new DOMParser().parseFromString(html, 'text/html')
  reemplazarReproductores(documento, extraerAudios(fuente))
  SELECTORES_A_BORRAR.forEach((selector) => {
    documento.querySelectorAll(selector).forEach((elemento) => elemento.remove())
  })
  documento.querySelectorAll('.collapsible-block-unfolded').forEach((bloque) => {
    bloque.style.display = 'block'
  })
  documento.querySelectorAll('*').forEach((elemento) => {
    ;[...elemento.attributes].forEach((atributo) => {
      if (atributo.name.startsWith('on')) {
        elemento.removeAttribute(atributo.name)
      }
    })
  })
  documento.querySelectorAll('a').forEach((enlace) => {
    const destino = enlace.getAttribute('href') ?? ''
    if (destino.startsWith('javascript:')) {
      enlace.removeAttribute('href')
      return
    }
    if (destino.startsWith('/')) {
      enlace.setAttribute('href', `${DOMINIO_WIKI}${destino}`)
    }
    enlace.setAttribute('target', '_blank')
    enlace.setAttribute('rel', 'noreferrer')
  })
  documento.querySelectorAll('img').forEach((imagen) => {
    imagen.setAttribute('loading', 'lazy')
    imagen.removeAttribute('width')
    imagen.removeAttribute('height')
  })
  return documento.body.innerHTML
}
