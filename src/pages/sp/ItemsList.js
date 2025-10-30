
import React from 'react'
import { useNavigate } from 'react-router-dom'
//import { createItem, getAvailableItems } from '../../api/items'
import ItemCard from '../../components/ItemCard'
import { useSession } from '../../session'

export default function SpItemsList() {
  const [items, setItems] = React.useState([])
  const [form, setForm] = React.useState({ itemName: '', description: '', rentalFee: 0 })
  const navigate = useNavigate()
  const { user } = useSession()

  const load = async () => {
    const data = null;
    // If you also want to see non-available items (like BOOKED/PENDING_RETURN), you’ll need a different backend endpoint.
    setItems(data.filter(i => i.serviceProviderUserId === user?.userId))
  }

  React.useEffect(() => { load() }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const onCreate = async (e) => {
    e.preventDefault()
    
    setForm({ itemName: '', description: '', rentalFee: 0 })
    await load()
  }

  return (
    <div style={{ padding: 16 }}>
      <h2>Your Items</h2>
      <form onSubmit={onCreate} style={{ display: 'grid', gap: 8, maxWidth: 480 }}>
        <input
          placeholder="Item Name"
          value={form.itemName}
          onChange={(e) => setForm(f => ({ ...f, itemName: e.target.value }))}
        />
        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm(f => ({ ...f, description: e.target.value }))}
        />
        <input
          type="number"
          placeholder="Rental Fee"
          value={form.rentalFee}
          onChange={(e) => setForm(f => ({ ...f, rentalFee: Number(e.target.value) }))}
        />
        <button type="submit">Add Item</button>
      </form>

      <div style={{ marginTop: 16 }}>
        {items.map(i => (
          <ItemCard key={i.id} item={i} onSelect={(id) => navigate(`/sp/items/${id}`)} />
        ))}
      </div>
    </div>
  )
}
