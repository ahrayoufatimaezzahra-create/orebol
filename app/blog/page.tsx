import type { Metadata } from 'next'
import Link from 'next/link'
import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react'
import { BLOG_POSTS } from '@/lib/data'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Blog — Consejos, Novedades y Guías de Equipamiento Hostelería',
  description:
    'Blog de Orebol: consejos de compra, novedades de maquinaria de hostelería, guías de mantenimiento y todo lo que necesitas saber sobre equipamiento para tu negocio.',
}

const CATEGORIES = ['Todos', 'Consejos', 'Novedades', 'Guías de compra']

const CATEGORY_COLORS: Record<string, string> = {
  Consejos: 'bg-blue-100 text-blue-700',
  Novedades: 'bg-green-100 text-green-700',
  'Guías de compra': 'bg-orange-100 text-orange-700',
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function BlogPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-b from-gray-50 to-white pt-10 pb-12 border-b">
        <div className="container-custom">
          <Breadcrumbs items={[{ label: 'Blog' }]} />
          <div className="mt-6 max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-black text-[#003399] mb-4">Blog</h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              Consejos, guías de compra y novedades del sector de la maquinaria para hostelería y comercio. Todo lo que
              necesitas saber para equipar mejor tu negocio.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-custom">
          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  cat === 'Todos'
                    ? 'bg-[#003399] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Posts grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="card group overflow-hidden hover:shadow-lg transition-shadow"
              >
                {/* Image placeholder */}
                <div className="bg-gradient-to-br from-[#003399]/10 to-[#0044cc]/5 h-48 flex items-center justify-center">
                  <div className="text-[#003399]/30 text-7xl font-black">
                    {post.category[0]}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-full ${
                        CATEGORY_COLORS[post.category] || 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      <Tag size={10} className="inline mr-1" />
                      {post.category}
                    </span>
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Clock size={10} />
                      {post.readTime} de lectura
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#003399] transition-colors leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Calendar size={10} />
                      {formatDate(post.date)}
                    </span>
                    <span className="text-[#003399] text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                      Leer más <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Coming soon note */}
          <div className="mt-12 text-center p-8 bg-gray-50 rounded-2xl">
            <p className="text-gray-600 mb-2 font-medium">Próximamente más contenido</p>
            <p className="text-sm text-gray-500">
              Seguimos publicando artículos con consejos y guías para ayudarle a tomar las mejores decisiones para su negocio.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
