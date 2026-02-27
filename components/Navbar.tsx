import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto p-4 flex justify-between items-center">
        <span className="font-bold text-blue-600 text-lg">
          MonPortfolio
        </span>

        <div className="flex gap-6">
          <Link href="/" className="hover:text-blue-600">
            Accueil
          </Link>
          <Link href="/about" className="hover:text-blue-600">
            À propos
          </Link>
          <Link href="/projects" className="hover:text-blue-600">
            Projets
          </Link>
          <Link href="/contact" className="hover:text-blue-600">
            Contact
          </Link>
        </div>
      </div>
    </nav>
  )
}
