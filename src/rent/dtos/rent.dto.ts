export type CreateRentRequestDto = {
    startDate: Date
    endDate: Date
    carId: number
    userId: number
}

export type ChangeStatusDto = {
    id: number
    status: string
}