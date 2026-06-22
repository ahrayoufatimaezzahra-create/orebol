'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Phone, ArrowRight, CheckCircle, Tag } from 'lucide-react'
import { CATEGORIES, type Category } from '@/lib/data'
import QuoteModal from '@/components/QuoteModal'

export default function CategoryClient({ category }: { category: Category }) {
  const [quoteModal, setQuoteModal] = useState<{ open: boolean; product: string }>({
    open: false,
    product: '',
  })

  return (
    <>
      <section className="py-16">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="lg:w-64 shrink-0">
              <div className="card p-6 sticky top-24">
                <h2 className="font-bold text-gray-900 mb-4">Otras Categorías</h2>
                <ul className="space-y-1">
                  {CATEGORIES.map((cat) => (
                    <li key={cat.slug}>
                      <Link
                        href={`/productos/${cat.slug}`}
                        className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                          cat.slug === category.slug
                            ? 'bg-[#003399] text-white font-medium'
                            : 'text-gray-600 hover:bg-gray-100 hover:text-[#003399]'
                        }`}
                      >
                        {cat.nameShort}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-6 border-t">
                  <p className="text-sm text-gray-600 mb-3">¿Necesita asesoramiento?</p>
                  <a
                    href="tel:+34956141415"
                    className="flex items-center gap-2 text-[#003399] font-semibold text-sm hover:underline"
                  >
                    <Phone size={14} />
                    956 14 14 15
                  </a>
                </div>
              </div>
            </aside>

            {/* Products */}
            <div className="flex-1">
              <p className="text-gray-600 text-sm mb-6">
                {category.products.length} productos en {category.name}
              </p>

              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {category.products.map((product) => (
                  <div key={product.id} className="card p-6 flex flex-col">
                    <div className="flex-1">
                      {product.brand && (
                        <div className="flex items-center gap-1 text-xs text-[#003399] font-medium mb-2">
                          <Tag size={10} />
                          {product.brand}
                          {product.model && <span className="text-gray-400">· {product.model}</span>}
                        </div>
                      )}
                      <h3 className="font-bold text-gray-900 mb-2 leading-tight">{product.name}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed mb-4">{product.description}</p>

                      {product.features && product.features.length > 0 && (
                        <ul className="space-y-1 mb-4">
                          {product.features.map((feat) => (
                            <li key={feat} className="flex items-start gap-2 text-xs text-gray-600">
                              <CheckCircle size={12} className="text-green-500 mt-0.5 shrink-0" />
                              {feat}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="border-t pt-4 mt-2 flex gap-2">
                      <button
                        onClick={() => setQuoteModal({ open: true, product: product.name })}
                        className="btn-primary text-sm py-2 px-4 flex-1 justify-center"
                      >
                        Solicitar Precio
                      </button>
                      <a
                        href="tel:+34956141415"
                        className="p-2 border border-gray-200 rounded-lg hover:border-[#003399] hover:text-[#003399] transition-colors"
                        aria-label="Llamar"
                      >
                        <Phone size={16} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* More products note */}
              <div className="mt-10 p-6 bg-blue-50 rounded-xl border border-blue-100">
                <p className="text-[#003399] font-semibold mb-2">
                  ¿Busca un modelo específico que no aparece aquí?
                </p>
                <p className="text-gray-600 text-sm mb-4">
                  Disponemos de un catálogo mucho más amplio de {category.name.toLowerCase()}. Consúltenos sin compromiso.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => setQuoteModal({ open: true, product: category.name })}
                    className="btn-primary text-sm py-2 px-4"
                  >
                    Pedir Información
                    <ArrowRight size={14} />
                  </button>
                  <a href="tel:+34956141415" className="btn-secondary text-sm py-2 px-4">
                    <Phone size={14} />
                    956 14 14 15
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <QuoteModal
        isOpen={quoteModal.open}
        onClose={() => setQuoteModal({ open: false, product: '' })}
        productName={quoteModal.product}
      />
    </>
  )
}
