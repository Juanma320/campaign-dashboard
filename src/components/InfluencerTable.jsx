const STATUSES = ['Prospecto', 'Contactado', 'Confirmado', 'Publicado']

// Colores por status para darle contexto visual rápido a cada fila.
const STATUS_COLORS = {
  Prospecto:  'bg-gray-100 text-gray-700',
  Contactado: 'bg-blue-100 text-blue-700',
  Confirmado: 'bg-green-100 text-green-700',
  Publicado:  'bg-purple-100 text-purple-700',
}

function InfluencerTable({ influencers, onStatusChange }) {
  if (influencers.length === 0) {
    return (
      <p className="text-gray-400 text-sm mt-4">
        No hay influencers que mostrar.
      </p>
    )
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm mt-4">
      <table className="min-w-full text-sm text-gray-700">
        <thead className="bg-gray-100 text-xs uppercase text-gray-500 tracking-wide">
          <tr>
            <th className="px-4 py-3 text-left">Nombre</th>
            <th className="px-4 py-3 text-left">Instagram</th>
            <th className="px-4 py-3 text-right">Seguidores</th>
            <th className="px-4 py-3 text-right">Engagement</th>
            <th className="px-4 py-3 text-left">Categoría</th>
            <th className="px-4 py-3 text-left">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white">
          {influencers.map(inf => (
            <tr key={inf.id} className="hover:bg-gray-50 transition-colors">

              {/* Nombre */}
              <td className="px-4 py-3 font-medium">{inf.name}</td>

              {/* Instagram URL — abre en nueva pestaña */}
              <td className="px-4 py-3">
                <a
                  href={inf.instagram_url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-500 hover:underline truncate max-w-[160px] block"
                >
                  {inf.instagram_url.replace('https://www.instagram.com/', '@')}
                </a>
              </td>

              {/* Seguidores formateado con separador de miles */}
              <td className="px-4 py-3 text-right">
                {inf.followers.toLocaleString('es-CO')}
              </td>

              {/* Engagement rate con 2 decimales */}
              <td className="px-4 py-3 text-right">
                {inf.engagement_rate.toFixed(2)}%
              </td>

              {/* Categoría */}
              <td className="px-4 py-3 text-gray-600">{inf.category}</td>

              {/* Status — dropdown editable */}
              <td className="px-4 py-3">
                <select
                  value={inf.status}
                  onChange={e => onStatusChange(inf.id, e.target.value)}
                  className={`text-xs font-semibold px-2 py-1 rounded-full border-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-400 ${STATUS_COLORS[inf.status]}`}
                >
                  {STATUSES.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default InfluencerTable
