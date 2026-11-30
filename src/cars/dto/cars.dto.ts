import { Prisma } from "../../generated/prisma/client.js"

export type CreateCarDto = {
    name: string
    brandId: string
    countryId: string
    perHourRentRate: number
    perDayRentRate: number
    imgSrc: string
}

export type UpdateCarDto = {
    id: number
    name: string
    brandId: string
    countryId: string
    perHourRentRate: number
    perDayRentRate: number
    imgSrc?: string
}