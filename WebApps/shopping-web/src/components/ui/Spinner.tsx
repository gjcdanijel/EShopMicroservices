import { Loader2 } from 'lucide-react'

export default function Spinner({ label }: { label?: string }) {
  return (
    <div className="py-10 flex items-center justify-center gap-3 text-stone-500 text-sm">
      <Loader2 className="animate-spin" size={18} />
      {label ?? 'Loading'}
    </div>
  )
}
