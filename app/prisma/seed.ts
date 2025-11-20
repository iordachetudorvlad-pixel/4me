import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const makes = ['BMW', 'Audi', 'Mercedes', 'Volkswagen', 'Toyota', 'Honda', 'Ford', 'Porsche']
const models: Record<string, string[]> = {
  'BMW': ['Series 3', 'Series 5', 'X5', 'M3', 'M4'],
  'Audi': ['A3', 'A4', 'Q5', 'Q7', 'RS6'],
  'Mercedes': ['C-Class', 'E-Class', 'S-Class', 'G-Wagon'],
  'Volkswagen': ['Golf', 'Passat', 'Tiguan', 'Touareg'],
  'Toyota': ['Corolla', 'Camry', 'RAV4', 'Land Cruiser'],
  'Honda': ['Civic', 'Accord', 'CR-V'],
  'Ford': ['Focus', 'Mustang', 'Fiesta', 'Kuga'],
  'Porsche': ['911', 'Cayenne', 'Panamera', 'Taycan']
}
const fuelTypes = ['Diesel', 'Benzina', 'Hibrid', 'Electric']
const transmissions = ['Automata', 'Manuala']

function getRandomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

async function main() {
  console.log('Start seeding...')

  // Create 50 random cars
  for (let i = 0; i < 50; i++) {
    const make = getRandomElement(makes)
    const model = getRandomElement(models[make])
    const year = getRandomInt(2015, 2024)

    // Logic for price based on year/make roughly
    let basePrice = 10000
    if (['BMW', 'Mercedes', 'Audi', 'Porsche'].includes(make)) basePrice += 15000
    basePrice += (year - 2015) * 2000
    const price = getRandomInt(basePrice - 5000, basePrice + 10000)

    const mileage = getRandomInt(0, 200000)

    await prisma.car.create({
      data: {
        make,
        model,
        year,
        price,
        mileage,
        fuelType: getRandomElement(fuelTypes),
        transmission: getRandomElement(transmissions),
        description: `O masina excelenta, ${make} ${model} din anul ${year}. Intretinuta corespunzator.`,
        imageUrl: `https://placehold.co/600x400/222/white?text=${make}+${model}`, // Placeholder image
      }
    })
  }

  console.log('Seeding finished.')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
