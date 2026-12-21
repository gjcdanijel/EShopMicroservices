import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="p-8">
      <h1 className="font-serif text-3xl mb-2">Not found</h1>
      <Link to="/" className="underline">
        Back home
      </Link>
    </div>
  )
}
