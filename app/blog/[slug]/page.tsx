import type { Metadata } from 'next'
import Link from 'next/link'
import { Calendar, Clock, ArrowLeft, ArrowRight, Tag } from 'lucide-react'
import { BLOG_POSTS } from '@/lib/data'
import Breadcrumbs from '@/components/Breadcrumbs'

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
  }
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

const SAMPLE_CONTENT: Record<string, string> = {
  'como-elegir-cortadora-fiambre': `
Una cortadora de fiambre es una inversión importante para cualquier establecimiento de hostelería o comercio alimentario. Elegir bien puede marcar la diferencia entre un servicio eficiente y problemas cotidianos. En esta guía le ayudamos a elegir el modelo perfecto.

## ¿Qué factores debe considerar?

**1. Volumen de trabajo diario**
El primer factor es cuánto usará la cortadora cada día. Para pequeños comercios con menos de 20 cortes diarios, una cortadora con hoja de 220-250mm y motor de 100-150W es más que suficiente. Para carnicerías y charcuterías con alto volumen, necesitará una hoja de 300mm y al menos 200W de potencia.

**2. Tipo de producto a cortar**
No todos los cortadores sirven para todo. Para embutidos blandos, cualquier modelo estándar funciona bien. Para jamón curado o quesos duros, necesita una hoja de mayor diámetro y estructura más robusta.

**3. Facilidad de limpieza**
En un establecimiento alimentario, la higiene es fundamental. Busque modelos con el menor número de recovecos posibles, piezas desmontables y superficies lisas. Los modelos con afilador integrado simplifican el mantenimiento.

**4. Normativa y seguridad**
Todos los modelos que comercializamos cumplen con la normativa CE y de seguridad alimentaria. Sin embargo, es importante que la instalación se realice correctamente y que el personal reciba formación básica de uso.

## Marcas recomendadas

En Orebol trabajamos principalmente con **Magriñá**, la marca española líder en maquinaria de corte, cuya calidad y durabilidad han sido probadas en miles de establecimientos de toda España.

## ¿Necesita asesoramiento personalizado?

Nuestro equipo puede ayudarle a elegir la cortadora perfecta para su negocio. Contáctenos sin compromiso.
  `,
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug)

  if (!post) {
    return (
      <div className="container-custom py-32 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Artículo no encontrado</h1>
        <Link href="/blog" className="btn-primary">
          Volver al blog
        </Link>
      </div>
    )
  }

  const content = SAMPLE_CONTENT[post.slug] || `
Este artículo está en preparación. Pronto publicaremos el contenido completo sobre **${post.title}**.

Mientras tanto, si tiene alguna pregunta relacionada con este tema, no dude en contactarnos. Estaremos encantados de asesorarle de forma personalizada.
  `

  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3)

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-b from-gray-50 to-white pt-10 pb-8 border-b">
        <div className="container-custom">
          <Breadcrumbs
            items={[
              { label: 'Blog', href: '/blog' },
              { label: post.title },
            ]}
          />
        </div>
      </section>

      <section className="py-12">
        <div className="container-custom">
          <div className="grid lg:grid-cols-4 gap-12">
            {/* Article */}
            <article className="lg:col-span-3">
              {/* Meta */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="text-xs font-medium px-3 py-1 bg-blue-100 text-blue-700 rounded-full flex items-center gap-1">
                  <Tag size={10} />
                  {post.category}
                </span>
                <span className="text-sm text-gray-400 flex items-center gap-1">
                  <Calendar size={14} />
                  {formatDate(post.date)}
                </span>
                <span className="text-sm text-gray-400 flex items-center gap-1">
                  <Clock size={14} />
                  {post.readTime} de lectura
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl font-black text-[#003399] mb-6 leading-tight">{post.title}</h1>

              {/* Featured image placeholder */}
              <div className="bg-gradient-to-br from-[#003399]/10 to-[#0044cc]/5 rounded-2xl h-64 flex items-center justify-center mb-8">
                <div className="text-[#003399]/20 text-9xl font-black">{post.category[0]}</div>
              </div>

              {/* Content */}
              <div className="prose prose-gray max-w-none">
                <p className="text-lg text-gray-600 leading-relaxed mb-6 font-medium">{post.excerpt}</p>
                {content.split('\n\n').map((paragraph, i) => {
                  if (paragraph.startsWith('## ')) {
                    return (
                      <h2 key={i} className="text-xl font-bold text-gray-900 mt-8 mb-4">
                        {paragraph.replace('## ', '')}
                      </h2>
                    )
                  }
                  if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                    return (
                      <p key={i} className="font-semibold text-gray-900 mb-3">
                        {paragraph.replace(/\*\*/g, '')}
                      </p>
                    )
                  }
                  return paragraph.trim() ? (
                    <p key={i} className="text-gray-600 leading-relaxed mb-4">
                      {paragraph.replace(/\*\*(.*?)\*\*/g, '$1')}
                    </p>
                  ) : null
                })}
              </div>

              {/* CTA */}
              <div className="mt-10 p-6 bg-[#003399] text-white rounded-2xl">
                <h3 className="text-lg font-bold mb-2">¿Necesita asesoramiento?</h3>
                <p className="text-blue-200 text-sm mb-4">
                  Nuestro equipo está disponible para ayudarle a encontrar el equipamiento perfecto para su negocio.
                </p>
                <div className="flex gap-3 flex-wrap">
                  <Link href="/contacto" className="btn-primary text-sm py-2 px-5">
                    Contactar ahora
                  </Link>
                  <a href="tel:+34956141415" className="btn-outline text-sm py-2 px-5">
                    956 14 14 15
                  </a>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-10 pt-8 border-t">
                <Link href="/blog" className="flex items-center gap-2 text-[#003399] font-medium hover:underline text-sm">
                  <ArrowLeft size={14} />
                  Volver al blog
                </Link>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                <div className="card p-5">
                  <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wider">Más artículos</h3>
                  <div className="space-y-4">
                    {otherPosts.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/blog/${p.slug}`}
                        className="block hover:text-[#003399] transition-colors group"
                      >
                        <p className="text-sm font-medium text-gray-800 group-hover:text-[#003399] leading-snug mb-1">
                          {p.title}
                        </p>
                        <p className="text-xs text-gray-400">{formatDate(p.date)}</p>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="card p-5 bg-[#003399] text-white">
                  <h3 className="font-bold mb-2">¿Tiene alguna pregunta?</h3>
                  <p className="text-blue-200 text-sm mb-4">Contacte con nuestro equipo de expertos.</p>
                  <a
                    href="tel:+34956141415"
                    className="flex items-center gap-2 text-white font-bold hover:text-blue-200 transition-colors text-sm"
                  >
                    956 14 14 15
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
