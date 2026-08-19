const Aviso = ({ tipo = 'info', titulo, detalle, accion }) => {
  return (
    <div className={`aviso aviso--${tipo}`}>
      <h2 className="aviso__titulo">{titulo}</h2>
      {detalle && <p className="aviso__detalle">{detalle}</p>}
      {accion}
    </div>
  )
}

export default Aviso
