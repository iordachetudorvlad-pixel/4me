'use client'

import { createCar } from '@/app/actions'
import Link from 'next/link'
import { ArrowLeft, UploadCloud } from 'lucide-react'
import { useFormStatus } from 'react-dom'

function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all hover:scale-[1.01] shadow-lg shadow-blue-900/20 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
    >
      {pending ? 'Se postează...' : 'Postează Anunțul'}
    </button>
  )
}

export default function PostCarPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8 flex items-center gap-4">
          <Link href="/" className="p-2 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-3xl font-bold">Vinde o mașină</h1>
        </div>

        <form action={createCar} className="bg-gray-800 p-8 rounded-2xl shadow-xl space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Marca</label>
              <select name="make" className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none" required>
                <option value="">Alege marca...</option>
                <option value="BMW">BMW</option>
                <option value="Audi">Audi</option>
                <option value="Mercedes">Mercedes</option>
                <option value="Volkswagen">Volkswagen</option>
                <option value="Toyota">Toyota</option>
                <option value="Ford">Ford</option>
                <option value="Porsche">Porsche</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Model</label>
              <input name="model" type="text" placeholder="ex. Seria 3" className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none" required />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Anul</label>
              <input name="year" type="number" min="1900" max="2025" placeholder="2020" className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Preț (€)</label>
              <input name="price" type="number" placeholder="15000" className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Kilometraj</label>
              <input name="mileage" type="number" placeholder="120000" className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none" required />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Combustibil</label>
              <select name="fuelType" className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none" required>
                <option value="Diesel">Diesel</option>
                <option value="Benzina">Benzina</option>
                <option value="Hibrid">Hibrid</option>
                <option value="Electric">Electric</option>
              </select>
            </div>
             <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Transmisie</label>
              <select name="transmission" className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none" required>
                <option value="Automata">Automata</option>
                <option value="Manuala">Manuala</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-400">Descriere</label>
            <textarea name="description" rows={4} className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Detalii despre starea mașinii..."></textarea>
          </div>

          {/* Image Placeholder Input - In real app this is a file upload */}
          <div className="border-2 border-dashed border-gray-700 rounded-xl p-8 text-center cursor-pointer hover:border-blue-500 transition-colors group">
             <UploadCloud className="w-10 h-10 text-gray-500 mx-auto mb-2 group-hover:text-blue-500" />
             <p className="text-gray-400">Imaginile vor fi generate automat pentru demo.</p>
          </div>

          <div className="pt-4">
             <SubmitButton />
          </div>
        </form>
      </div>
    </div>
  )
}
