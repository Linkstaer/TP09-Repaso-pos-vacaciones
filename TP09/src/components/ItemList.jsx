import ItemCard from './ItemCard'

const ItemList = ({ items, esFavorito, onAlternarFavorito }) => {
  return (
    <div className="grilla">
      {items.map((item) => (
        <ItemCard
          key={item.id}
          item={item}
          esFavorito={esFavorito(item.id)}
          onAlternarFavorito={onAlternarFavorito}
        />
      ))}
    </div>
  )
}

export default ItemList
