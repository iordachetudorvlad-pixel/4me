'use server'

import prisma from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export type GetCarsParams = {
  page?: number
  query?: string
  minPrice?: number
  maxPrice?: number
  make?: string
}

export async function getCars({ page = 1, query = '', minPrice, maxPrice, make }: GetCarsParams) {
  const limit = 12
  const skip = (page - 1) * limit

  const where: any = {
    OR: [
      { make: { contains: query } },
      { model: { contains: query } },
    ],
  }

  if (minPrice) where.price = { ...where.price, gte: minPrice }
  if (maxPrice) where.price = { ...where.price, lte: maxPrice }
  if (make && make !== 'All') where.make = make

  const [cars, total] = await Promise.all([
    prisma.car.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.car.count({ where })
  ])

  return {
    cars,
    totalPages: Math.ceil(total / limit)
  }
}

export async function getCar(id: string) {
  return await prisma.car.findUnique({
    where: { id }
  })
}

export async function createCar(formData: FormData) {
  const make = formData.get('make') as string
  const model = formData.get('model') as string
  const year = parseInt(formData.get('year') as string)
  const price = parseInt(formData.get('price') as string)
  const mileage = parseInt(formData.get('mileage') as string)
  const fuelType = formData.get('fuelType') as string
  const transmission = formData.get('transmission') as string
  const description = formData.get('description') as string

  // In a real app, we would upload the file to S3/Blob storage.
  // Here we just use a placeholder or the URL if provided.
  // For demo simplicity, assuming the user might paste a URL or we generate one.
  // Let's assume we just generate a placeholder based on make/model for now if no url provided.
  let imageUrl = `https://placehold.co/600x400/222/white?text=${make}+${model}`

  await prisma.car.create({
    data: {
      make,
      model,
      year,
      price,
      mileage,
      fuelType,
      transmission,
      description,
      imageUrl
    }
  })

  revalidatePath('/')
  redirect('/')
}
