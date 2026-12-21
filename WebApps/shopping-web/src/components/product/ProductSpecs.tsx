const rows: Array<[string, string]> = [
  ['Finish', 'Matte Black'],
  ['Control', 'Digital Touch Panel'],
  ['Display', 'LED'],
  ['Handle', 'Stainless Steel'],
  ['Basket', 'Removable with Perforated Tray'],
  ['Exterior', 'Heat-Resistant Housing'],
]

export default function ProductSpecs() {
  return (
    <dl className="text-sm">
      {rows.map(([label, value]) => (
        <div key={label} className="flex gap-6 py-1">
          <dt className="w-24 text-stone-500">{label}:</dt>
          <dd className="font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
