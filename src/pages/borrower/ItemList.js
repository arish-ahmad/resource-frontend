import React from 'react'
import { useNavigate } from 'react-router-dom'
//import { getAvailableItems } from '../../api/items'
import ItemCard from '../../components/ItemCard'
import { useSession } from '../../session'

export default function BorrowerItemsList() {
  const [items, setItems] = React.useState([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState(null)
  const navigate = useNavigate()
  const { user } = useSession()

  const load = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = null;
      // If borrowers should not see their own items, keep the filter below.
      // If they should see everything available, remove the filter.
      const filtered = data.filter(i => i.serviceProviderUserId !== user?.userId)
      setItems(filtered)
    } catch (e) {
      setError(e?.message || 'Failed to load items')
    } finally {
      setLoading(false)
    }
  }

  React.useEffect(() => { load() }, []) // eslint-disable-line react-hooks/exhaustive-deps

  if (loading) {
    return <div style={{ padding: 16 }}>Loading items…</div>
  }

  if (error) {
    return (
      <div style={{ padding: 16 }}>
        <div style={{ color: 'crimson', marginBottom: 8 }}>Error: {String(error)}</div>
        <button onClick={load}>Retry</button>
      </div>
    )
  }

  return (
    <div style={{ padding: 16 }}>
      <h2>Available Items</h2>
      {items.length === 0 ? (
        <div>No items available right now.</div>
      ) : (
        <div style={{ marginTop: 16 }}>
          {items.map(i => (
            <ItemCard
              key={i.id}
              item={i}
              onSelect={(id) => navigate(`/borrower/items/${id}`)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
