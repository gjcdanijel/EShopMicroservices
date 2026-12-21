import { Link } from 'react-router-dom'

import ProductCard from '@/components/product/ProductCard'
import { useProducts } from '@/hooks/useProducts'

export default function Home() {
  const { data, isLoading, isError } = useProducts()

  return (
    <div className="space-y-10">
      <section className="rounded-card bg-ink text-paper overflow-hidden">
        <div className="grid md:grid-cols-2 gap-6 p-10 md:p-14">
          <div className="space-y-6">
            <h1 className="font-serif text-4xl md:text-5xl leading-tight">
              The Art <br /> of Modern Living
            </h1>
            <p className="text-stone-300 max-w-sm">
              Discover the new AURA collection. Designed to elevate every moment
              in your kitchen.
            </p>
            <Link
              to="/products"
              className="inline-block rounded-full bg-paper text-ink px-6 py-3 text-sm"
            >
              Explore Collection
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="font-serif text-2xl md:text-3xl">
            The Classic Collection{' '}
            <span className="text-stone-500 text-base">
              {data ? `(${data.length})` : ''}
            </span>
          </h2>
          <Link to="/products" className="text-sm border-b border-ink pb-0.5">
            Explore all
          </Link>
        </div>

        {isLoading && <ProductGridSkeleton />}
        {isError && <p className="text-stone-500">Could not load products.</p>}
        {data && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {data.slice(0, 8).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="space-y-3">
          <div className="aspect-square rounded-card bg-stone-100 animate-pulse" />
          <div className="h-4 w-2/3 bg-stone-100 rounded animate-pulse" />
          <div className="h-3 w-1/3 bg-stone-100 rounded animate-pulse" />
        </div>
      ))}
    </div>
  )
}
