import { getCar } from '@/app/actions'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ArrowLeft, Calendar, Gauge, Fuel, Cog, CheckCircle } from 'lucide-react'

export default async function CarPage({ params }: { params: Promise<{ id: string }> }) {
  // Await params for Next.js 15+ compatibility
  const { id } = await params;
  const car = await getCar(id)

  if (!car) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white pb-20">
      {/* Navigation */}
      <nav className="p-4 absolute top-0 left-0 z-10">
        <Link href="/" className="flex items-center gap-2 bg-black/50 backdrop-blur px-4 py-2 rounded-full hover:bg-black/70 transition-colors">
          <ArrowLeft className="w-5 h-5" /> Inapoi
        </Link>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        {/* Image Section */}
        <div className="relative h-[50vh] lg:h-auto bg-gray-800">
          <Image
            src={car.imageUrl}
            alt={`${car.make} ${car.model}`}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
           <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent h-32 lg:hidden"></div>
        </div>

        {/* Details Section */}
        <div className="p-8 lg:p-12 flex flex-col justify-center lg:bg-gray-900/50">
           <div className="space-y-6 max-w-xl">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-2">{car.make} {car.model}</h1>
                <p className="text-3xl text-blue-500 font-bold">€{car.price.toLocaleString()}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 py-6 border-y border-gray-800">
                 <div className="flex items-center gap-3">
                    <div className="p-3 bg-gray-800 rounded-lg text-blue-400"><Calendar className="w-6 h-6"/></div>
                    <div>
                       <p className="text-xs text-gray-400">Anul</p>
                       <p className="font-semibold">{car.year}</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-3">
                    <div className="p-3 bg-gray-800 rounded-lg text-blue-400"><Gauge className="w-6 h-6"/></div>
                    <div>
                       <p className="text-xs text-gray-400">Rulaj</p>
                       <p className="font-semibold">{car.mileage.toLocaleString()} km</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-3">
                    <div className="p-3 bg-gray-800 rounded-lg text-blue-400"><Fuel className="w-6 h-6"/></div>
                    <div>
                       <p className="text-xs text-gray-400">Combustibil</p>
                       <p className="font-semibold">{car.fuelType}</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-3">
                    <div className="p-3 bg-gray-800 rounded-lg text-blue-400"><Cog className="w-6 h-6"/></div>
                    <div>
                       <p className="text-xs text-gray-400">Transmisie</p>
                       <p className="font-semibold">{car.transmission}</p>
                    </div>
                 </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Descriere</h3>
                <p className="text-gray-400 leading-relaxed">{car.description}</p>
              </div>

              <div className="space-y-3">
                 <h3 className="text-xl font-semibold">Facilități</h3>
                 <div className="flex flex-wrap gap-3">
                    {['Aer Condiționat', 'Navigație', 'Bluetooth', 'Senzori parcare', 'Încălzire scaune'].map(feat => (
                       <span key={feat} className="flex items-center gap-2 bg-gray-800 px-3 py-1 rounded-full text-sm text-gray-300">
                          <CheckCircle className="w-4 h-4 text-green-500" /> {feat}
                       </span>
                    ))}
                 </div>
              </div>

              <div className="pt-8">
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all hover:scale-[1.02] shadow-lg shadow-blue-900/20">
                  Contactează Vânzătorul
                </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  )
}
