import formatRwf from '../utils/currency'

function MenuItemCard({ item, onAdd }) {
  return (
    <article className="glass-card rounded-2xl p-5 transition hover:scale-[1.02]">
      <p className="text-xs uppercase tracking-[0.3em] text-zinc-300">{item.category}</p>
      <h3 className="mt-2 text-xl font-semibold">{item.name}</h3>
      <p className="mt-2 min-h-11 text-sm text-zinc-300">{item.description}</p>
      <div className="mt-4 flex items-center justify-between">
        <p className="text-lg font-bold">{formatRwf(item.price)}</p>
        <button
          className="rounded-xl border border-white px-4 py-2 text-sm font-medium transition hover:bg-white hover:text-black"
          onClick={() => onAdd(item)}
        >
          Add to Cart
        </button>
      </div>
    </article>
  )
}

export default MenuItemCard
