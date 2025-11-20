import { getCars } from './actions'
import Link from 'next/link'
import { SearchInput } from './components/search-input'
import { CarCard } from './components/car-card'

export const dynamic = 'force-dynamic'

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ query?: string; page?: string; make?: string; minPrice?: string; maxPrice?: string }>
}) {
  // Await searchParams for Next.js 15+ compatibility (although v16 might also require it)
  const params = await searchParams;
  const query = params.query || ''
  const page = Number(params.page) || 1
  const make = params.make || ''

  const { cars, totalPages } = await getCars({
    query,
    page,
    make: make === 'All' ? undefined : make
  })

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="border-b border-gray-800 p-4 sticky top-0 z-10 bg-gray-900/95 backdrop-blur">
        <div className="container mx-auto flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-blue-500 tracking-tighter">
            TURBO<span className="text-white">MARKET</span>
          </Link>
          <Link
            href="/post"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            Vinde Mașina
          </Link>
        </div>
      </header>

      {/* Hero / Search Section */}
      <div className="bg-gradient-to-b from-gray-800 to-gray-900 py-12 px-4">
        <div className="container mx-auto max-w-4xl text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Găsește mașina visurilor tale. <br/>
            <span className="text-blue-500">Instantaneu.</span>
          </h1>
          <div className="max-w-2xl mx-auto">
            <SearchInput />
          </div>
        </div>
      </div>

      {/* Filter Tags (Quick selection) */}
      <div className="container mx-auto px-4 py-4 overflow-x-auto whitespace-nowrap no-scrollbar">
         <div className="flex space-x-2">
            {['All', 'BMW', 'Audi', 'Mercedes', 'Volkswagen', 'Toyota', 'Porsche'].map((brand) => (
              <Link
                key={brand}
                href={`/?make=${brand}`}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                   (make === brand || (brand === 'All' && !make))
                   ? 'bg-white text-black'
                   : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {brand}
              </Link>
            ))}
         </div>
      </div>

      {/* Grid */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>

        {cars.length === 0 && (
           <div className="text-center py-20 text-gray-500">
             Nu am găsit nicio mașină conform criteriilor tale.
           </div>
        )}

        {/* Pagination */}
        <div className="flex justify-center mt-12 space-x-2">
           {page > 1 && (
             <Link href={`/?page=${page - 1}&query=${query}&make=${make}`} className="px-4 py-2 bg-gray-800 rounded hover:bg-gray-700">
               Anterior
             </Link>
           )}
           <span className="px-4 py-2 text-gray-400">Pagina {page} din {totalPages}</span>
           {page < totalPages && (
             <Link href={`/?page=${page + 1}&query=${query}&make=${make}`} className="px-4 py-2 bg-gray-800 rounded hover:bg-gray-700">
               Următor
             </Link>
           )}
        </div>
      </div>
    </main>
  )
}
