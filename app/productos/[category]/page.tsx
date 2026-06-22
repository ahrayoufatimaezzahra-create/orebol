import { CATEGORIES } from '@/lib/data'
import CategoryClient from './CategoryClient'
import Breadcrumbs from '@/components/Breadcrumbs'
import type { Metadata } from 'next'

export async function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }))
}

export async function generateMetadata({ params }: { params: { category: string } }): Promise<Metadata> {
  const category = CATEGORIES.find((c) => c.slug === params.category)
  if (!category) return {}
  return {
    title: `${category.name} — Equipamiento Hostelería Jerez`,
    description: category.longDescription,
  }
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const category = CATEGORIES.find((c) => c.slug === params.category)

  if (!category) {
    return (
      <div className="container-custom py-32 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Categoría no encontrada</h1>
        <a href="/productos" className="btn-primary inline-flex">
          Ver todos los productos
        </a>
      </div>
    )
  }

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-b from-gray-50 to-white pt-10 pb-12 border-b">
        <div className="container-custom">
          <Breadcrumbs
            items={[
              { label: 'Productos', href: '/productos' },
              { label: category.name },
            ]}
          />
          <div className="mt-6 max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-black text-[#003399] mb-4">{category.name}</h1>
            <p className="text-gray-600 text-lg leading-relaxed">{category.longDescription}</p>
          </div>
        </div>
      </section>

      <CategoryClient category={category} />
    </>
  )
}
