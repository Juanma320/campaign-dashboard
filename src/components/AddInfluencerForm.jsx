import { useState } from 'react'

const EMPTY_FORM = { name: '', instagram_url: '', category: '' }

function AddInfluencerForm({ onAdd }) {
  const [form, setForm] = useState(EMPTY_FORM)

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    onAdd(form)
    setForm(EMPTY_FORM) // reset después de enviar
  }

  return (
    <details className="bg-white border border-gray-200 rounded-lg shadow-sm mb-4">
      <summary className="px-4 py-3 cursor-pointer text-sm font-semibold text-gray-700 hover:bg-gray-50 rounded-lg select-none">
        ➕ Agregar influencer
      </summary>

      <form
        onSubmit={handleSubmit}
        className="flex flex-wrap gap-3 px-4 py-4 border-t border-gray-100"
      >
        {/* Nombre */}
        <div className="flex flex-col gap-1 flex-1 min-w-[180px]">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Nombre
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Ej: Juan Pérez"
            className="text-sm border border-gray-300 rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Instagram URL */}
        <div className="flex flex-col gap-1 flex-1 min-w-[220px]">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Instagram URL
          </label>
          <input
            type="url"
            name="instagram_url"
            value={form.instagram_url}
            onChange={handleChange}
            required
            placeholder="https://www.instagram.com/usuario"
            className="text-sm border border-gray-300 rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Categoría (texto libre — puede escribir cualquiera) */}
        <div className="flex flex-col gap-1 flex-1 min-w-[180px]">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Categoría
          </label>
          <input
            type="text"
            name="category"
            value={form.category}
            onChange={handleChange}
            required
            placeholder="Ej: Fitness & Nutrición"
            className="text-sm border border-gray-300 rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Submit */}
        <div className="flex items-end">
          <button
            type="submit"
            className="text-sm font-semibold bg-blue-600 text-white px-4 py-1.5 rounded-md hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1"
          >
            Agregar
          </button>
        </div>
      </form>
    </details>
  )
}

export default AddInfluencerForm
