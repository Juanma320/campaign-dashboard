import { useState } from 'react'
import rawData from './data/influencers.json'
import InfluencerTable from './components/InfluencerTable'
import Filters from './components/Filters'
import AddInfluencerForm from './components/AddInfluencerForm'

// Inyectamos `id` y `status` al cargar los datos por primera vez.
// El JSON original no se modifica — el estado vive solo en memoria.
const initialInfluencers = rawData.map((influencer) => ({
  ...influencer,
  id: crypto.randomUUID(),
  status: 'Prospecto',
}))

function App() {
  const [influencers, setInfluencers] = useState(initialInfluencers)
  const [filters, setFilters] = useState({ category: '', platform: 'Instagram' })

  // Actualiza el status de un influencer específico por su id.
  function handleStatusChange(id, newStatus) {
    setInfluencers(prev =>
      prev.map(inf => (inf.id === id ? { ...inf, status: newStatus } : inf))
    )
  }

  // Agrega un nuevo influencer con status por defecto "Prospecto".
  function handleAdd(newInfluencer) {
    setInfluencers(prev => [
      ...prev,
      {
        ...newInfluencer,
        id: Date.now(),
        followers: 0,
        engagement_rate: 0,
        status: 'Prospecto',
      },
    ])
  }

  // Filtrado inline — simple y directo, sin useMemo.
  const filtered = influencers.filter(inf => {
    if (filters.category && inf.category !== filters.category) return false
    return true
  })

  // Categorías únicas derivadas del array actual (para el select de filtros).
  const categories = [...new Set(influencers.map(inf => inf.category))].sort()

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        📣 Campaign Dashboard
      </h1>

      <AddInfluencerForm onAdd={handleAdd} />

      <Filters
        filters={filters}
        setFilters={setFilters}
        categories={categories}
      />

      <p className="text-gray-400 text-xs mt-3 mb-1">
        Mostrando {filtered.length} de {influencers.length} influencers
      </p>

      <InfluencerTable
        influencers={filtered}
        onStatusChange={handleStatusChange}
      />
    </div>
  )
}

export default App
