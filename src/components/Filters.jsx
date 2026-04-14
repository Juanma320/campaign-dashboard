// Plataformas disponibles. Por ahora solo Instagram; fácil de extender luego.
const PLATFORMS = ['Instagram']

function Filters({ filters, setFilters, categories }) {
  function handleCategoryChange(e) {
    setFilters(prev => ({ ...prev, category: e.target.value }))
  }

  function handlePlatformChange(e) {
    setFilters(prev => ({ ...prev, platform: e.target.value }))
  }

  function handleReset() {
    setFilters({ category: '', platform: 'Instagram' })
  }

  return (
    <div className="flex flex-wrap items-end gap-4 bg-white border border-gray-200 rounded-lg px-4 py-3 shadow-sm">

      {/* Filtro por categoría */}
      <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
          Categoría
        </label>
        <select
          value={filters.category}
          onChange={handleCategoryChange}
          className="text-sm border border-gray-300 rounded-md px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">Todas</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Filtro por plataforma */}
      <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
          Plataforma
        </label>
        <select
          value={filters.platform}
          onChange={handlePlatformChange}
          className="text-sm border border-gray-300 rounded-md px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          {PLATFORMS.map(p => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>

      {/* Botón de reset — solo visible si hay algún filtro activo */}
      {filters.category && (
        <button
          onClick={handleReset}
          className="text-xs text-blue-500 hover:text-blue-700 underline self-end pb-1.5"
        >
          Limpiar filtros
        </button>
      )}

    </div>
  )
}

export default Filters
