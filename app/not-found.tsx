import Link from 'next/link'
import { Home, Search, Phone } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="container-custom text-center max-w-xl py-20">
        <div className="text-8xl font-black text-[#003399]/20 mb-4">404</div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Página no encontrada</h1>
        <p className="text-gray-600 mb-8 leading-relaxed">
          Lo sentimos, la página que busca no existe o ha sido movida. Puede navegar a nuestra página de inicio o
          contactar con nosotros.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn-primary justify-center">
            <Home size={18} />
            Ir al inicio
          </Link>
          <Link href="/productos" className="btn-secondary justify-center">
            <Search size={18} />
            Ver productos
          </Link>
          <a href="tel:+34956141415" className="btn-secondary justify-center">
            <Phone size={18} />
            956 14 14 15
          </a>
        </div>
      </div>
    </div>
  )
}
