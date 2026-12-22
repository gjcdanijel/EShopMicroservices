export default function Footer() {
  return (
    <footer className="mt-20 border-t border-stone-100">
      <div className="mx-auto max-w-7xl px-6 py-8 text-sm text-stone-500 flex justify-between">
        <span>eCommerce</span>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  )
}
