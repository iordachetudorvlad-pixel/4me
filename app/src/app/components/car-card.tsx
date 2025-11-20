import Link from 'next/link'
import Image from 'next/image'
import { Car } from '@prisma/client'
import { Calendar, Gauge, Fuel } from 'lucide-react'

export function CarCard({ car }: { car: Car }) {
  return (
    <Link href={`/cars/${car.id}`} className="group block bg-gray-800 rounded-xl overflow-hidden hover:ring-2 hover:ring-blue-500 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-700">
        <Image
          src={car.imageUrl}
          alt={`${car.make} ${car.model}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-12">
           <h3 className="text-xl font-bold text-white">{car.make} {car.model}</h3>
           <p className="text-blue-400 font-bold text-lg">€{car.price.toLocaleString()}</p>
        </div>
      </div>
      <div className="p-4 space-y-3">
        <div className="flex justify-between text-sm text-gray-400">
          <div className="flex items-center gap-1">
             <Calendar className="w-4 h-4" />
             <span>{car.year}</span>
          </div>
          <div className="flex items-center gap-1">
             <Gauge className="w-4 h-4" />
             <span>{car.mileage.toLocaleString()} km</span>
          </div>
          <div className="flex items-center gap-1">
             <Fuel className="w-4 h-4" />
             <span>{car.fuelType}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
