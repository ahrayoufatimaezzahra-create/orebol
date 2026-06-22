import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Phone,
  ArrowRight,
  Scissors,
  Flame,
  Thermometer,
  Scale,
  Monitor,
  LayoutGrid,
  Zap,
  Wrench,
  Award,
  HeadphonesIcon,
  BadgeDollarSign,
  ShieldCheck,
  Star,
  ChevronRight,
} from 'lucide-react'
import { CATEGORIES, BRANDS, TESTIMONIALS, SITE_CONFIG } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Equipamiento Comercial para Hostelería en Jerez de la Frontera',
  description:
    'Orebol: distribuidores oficiales de Zanussi, Teka, GE y Magriñá en Jerez de la Frontera. Venta, instalación y reparación de maquinaria de hostelería y comercio. Llámenos: 956 14 14 15.',
}

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  'maquinaria-hosteleria': <Scissors size={32} />,
  'cocinas-industriales': <Flame size={32} />,
  'equipos-frio': <Thermometer size={32} />,
  'balanzas-basculas': <Scale size={32} />,
  'registradoras-tpv': <Monitor size={32} />,
  'estanterias-mobiliario': <LayoutGrid size={32} />,
  'pequeno-electrodomestico': <Zap size={32} />,
  'repuestos-reparacion': <Wrench size={32} />,
}

const WHY_CHOOSE_US = [
  {
    icon: <Award size={28} />,
    title: 'Más de 30 Años de Experiencia',
    description:
      'Décadas equipando restaurantes, hoteles, carnicerías y comercios en la provincia de Cádiz. Conocemos las necesidades reales de cada tipo de negocio.',
  },
  {
    icon: <HeadphonesIcon size={28} />,
    title: 'Servicio Técnico Propio',
    description:
      'Contamos con técnicos especializados propios para reparación y mantenimiento. Respuesta rápida cuando su maquinaria más lo necesita.',
  },
  {
    icon: <BadgeDollarSign size={28} />,
    title: 'Precios Competitivos',
    description:
      'Trabajamos directamente con los fabricantes, lo que nos permite ofrecerle los mejores precios del mercado sin intermediarios.',
  },
  {
    icon: <ShieldCheck size={28} />,
    title: 'Distribuidores Oficiales',
    description:
      'Somos distribuidores oficiales autorizados de Zanussi, General Electric, Teka y Magriñá. Garantía de producto y postventa asegurada.',
  },
]

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#001a66] via-[#003399] to-[#0044cc] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#E63946] rounded-full blur-3xl" />
        </div>
        <div className="container-custom py-24 md:py-32 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white text-sm font-medium px-4 py-2 rounded-full mb-6 border border-white/20">
              <ShieldCheck size={14} />
              Distribuidores Oficiales · Zanussi · GE · Teka · Magriñá
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-6">
              Equipamiento profesional para hostelería y comercio{' '}
              <span className="text-[#E63946]">en Jerez</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-4 leading-relaxed max-w-3xl">
              Más de {SITE_CONFIG.yearsInBusiness} años equipando negocios en la provincia de Cádiz
            </p>
            <p className="text-blue-200 mb-10 max-w-2xl leading-relaxed">
              Venta, instalación y reparación de maquinaria de hostelería. Cortadoras, cocinas industriales, equipos
              de frío, balanzas, TPV y mucho más. Servicio técnico oficial con garantía.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/productos" className="btn-primary text-base py-4 px-8 justify-center">
                Ver Productos
                <ArrowRight size={18} />
              </Link>
              <Link href="/contacto" className="btn-outline text-base py-4 px-8 justify-center">
                Solicitar Presupuesto
              </Link>
            </div>
            <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex items-center gap-3 text-white hover:text-blue-200 transition-colors group"
              >
                <div className="p-2 bg-white/20 rounded-lg group-hover:bg-white/30 transition-colors">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs text-blue-200">Llámenos ahora</p>
                  <p className="text-lg font-bold">{SITE_CONFIG.phone}</p>
                </div>
              </a>
              <div className="hidden sm:block h-10 w-px bg-white/20" />
              <div className="text-sm text-blue-200">
                <p>Lun – Vie: 9:00–14:00 / 16:00–19:00</p>
                <p>Sábado: 9:00–14:00</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-[#E63946] text-white py-6">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '+30', label: 'Años de experiencia' },
              { value: '4', label: 'Marcas oficiales' },
              { value: '+500', label: 'Clientes activos' },
              { value: '48h', label: 'Respuesta técnica' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-black">{stat.value}</p>
                <p className="text-sm text-red-100 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">Nuestros Productos</h2>
            <p className="section-subtitle">
              Amplia gama de equipamiento profesional para todo tipo de establecimientos de hostelería y comercio
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/productos/${cat.slug}`}
                className="card p-6 group hover:border-[#003399] border-2 border-transparent cursor-pointer"
              >
                <div className="text-[#003399] mb-4 group-hover:scale-110 transition-transform duration-200">
                  {CATEGORY_ICONS[cat.slug]}
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-sm leading-tight">{cat.name}</h3>
                <p className="text-xs text-gray-500 line-clamp-2">{cat.description}</p>
                <div className="flex items-center gap-1 mt-4 text-[#003399] text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Ver productos <ArrowRight size={12} />
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/productos" className="btn-secondary">
              Ver todo el catálogo
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Distribuidores Oficiales</h2>
            <p className="text-gray-500">Las mejores marcas del sector, con garantía y servicio oficial</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {BRANDS.map((brand) => (
              <Link
                key={brand.slug}
                href={`/marcas#${brand.slug}`}
                className="flex flex-col items-center gap-3 p-6 rounded-xl border-2 border-gray-100 hover:border-[#003399] hover:shadow-md transition-all group"
              >
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center text-2xl font-black text-white"
                  style={{ backgroundColor: brand.color }}
                >
                  {brand.logo}
                </div>
                <div className="text-center">
                  <p className="font-bold text-gray-900 text-sm">{brand.name}</p>
                  <p className="text-xs text-gray-500 mt-1">{brand.categories[0]}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">¿Por qué elegir Orebol?</h2>
            <p className="section-subtitle">
              La confianza de cientos de negocios en Jerez y la provincia de Cádiz nos avala
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map((item, i) => (
              <div
                key={i}
                className="card p-6 text-center hover:border-l-4 hover:border-l-[#003399] transition-all"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-[#003399]/10 text-[#003399] rounded-xl">{item.icon}</div>
                </div>
                <h3 className="font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">Lo que dicen nuestros clientes</h2>
            <p className="section-subtitle">
              Cientos de negocios en Jerez y Cádiz confían en nosotros para equipar sus instalaciones
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="card p-6">
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-4 italic">&ldquo;{t.text}&rdquo;</p>
                <div className="border-t pt-3">
                  <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.business}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services CTA strip */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Servicios Profesionales</h2>
            <p className="text-gray-500">Más allá de la venta, le acompañamos durante toda la vida de su equipamiento</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: <Wrench size={20} />, title: 'Servicio Técnico', href: '/servicios#servicio-tecnico' },
              { icon: <Scale size={20} />, title: 'Control Metrológico', href: '/servicios#control-metrologico' },
              { icon: <Award size={20} />, title: 'Instalación Oficial', href: '/servicios#instalacion' },
              { icon: <ShieldCheck size={20} />, title: 'Mantenimiento', href: '/servicios#mantenimiento' },
            ].map((s) => (
              <Link
                key={s.title}
                href={s.href}
                className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-200 hover:border-[#003399] hover:shadow-md transition-all group"
              >
                <div className="p-2 bg-[#003399]/10 text-[#003399] rounded-lg group-hover:bg-[#003399] group-hover:text-white transition-colors">
                  {s.icon}
                </div>
                <span className="font-semibold text-gray-800 text-sm">{s.title}</span>
                <ChevronRight size={16} className="ml-auto text-gray-400 group-hover:text-[#003399] transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Banner */}
      <section className="bg-gradient-to-r from-[#003399] to-[#0044cc] text-white py-20">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-4">
            ¿Necesita equipar su negocio?
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Cuéntenos sus necesidades y le asesoraremos sin compromiso. Más de 30 años encontrando la solución
            perfecta para cada negocio.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={SITE_CONFIG.phoneHref} className="btn-outline text-base py-4 px-8 justify-center">
              <Phone size={18} />
              {SITE_CONFIG.phone}
            </a>
            <Link href="/contacto" className="btn-primary text-base py-4 px-8 justify-center bg-[#E63946] border-[#E63946] hover:bg-[#c2303c]">
              Solicitar Presupuesto Gratuito
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
