'use client'

import { useState } from 'react'
import { X, Send, CheckCircle } from 'lucide-react'

type Props = {
  isOpen: boolean
  onClose: () => void
  productName?: string
}

export default function QuoteModal({ isOpen, onClose, productName }: Props) {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    product: productName || '',
  })

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleClose = () => {
    setSubmitted(false)
    setForm({ name: '', email: '', phone: '', company: '', message: '', product: productName || '' })
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && handleClose()}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <div>
            <h2 className="text-xl font-bold text-[#003399]">Solicitar Presupuesto</h2>
            {productName && (
              <p className="text-sm text-gray-500 mt-1">
                Producto: <span className="font-medium text-gray-700">{productName}</span>
              </p>
            )}
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Cerrar"
          >
            <X size={20} />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center">
            <div className="flex justify-center mb-4">
              <CheckCircle size={56} className="text-green-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">¡Solicitud enviada!</h3>
            <p className="text-gray-600 mb-6">
              Hemos recibido tu solicitud de presupuesto. Nos pondremos en contacto contigo en las próximas 24 horas.
            </p>
            <p className="text-sm text-gray-500 mb-6">
              Si necesitas una respuesta urgente, llámanos al{' '}
              <a href="tel:+34956141415" className="text-[#003399] font-semibold">
                956 14 14 15
              </a>
            </p>
            <button onClick={handleClose} className="btn-primary w-full justify-center">
              Cerrar
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nombre <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003399] text-sm"
                  placeholder="Su nombre"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Empresa</label>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003399] text-sm"
                  placeholder="Nombre del negocio"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003399] text-sm"
                placeholder="correo@ejemplo.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Teléfono <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003399] text-sm"
                placeholder="600 000 000"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Producto de interés</label>
              <input
                type="text"
                value={form.product}
                onChange={(e) => setForm({ ...form, product: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003399] text-sm"
                placeholder="¿Qué producto le interesa?"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mensaje</label>
              <textarea
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#003399] text-sm resize-none"
                placeholder="Cuéntenos más sobre su necesidad..."
              />
            </div>
            <p className="text-xs text-gray-500">
              Al enviar este formulario acepta nuestra{' '}
              <a href="/privacidad" className="text-[#003399] underline">
                Política de Privacidad
              </a>
              .
            </p>
            <button type="submit" className="btn-primary w-full justify-center gap-2">
              <Send size={16} />
              Enviar Solicitud
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
