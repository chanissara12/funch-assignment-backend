import { Injectable } from '@nestjs/common';
import { CarRentApproval, Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { ChangeStatusDto, CreateRentRequestDto } from './dtos/rent.dto.js';

@Injectable()
export class RentService {
  constructor(private readonly prisma: PrismaService) { }

  calDayAndHour(startDate: Date, endDate: Date) {
    if (startDate != undefined && endDate != undefined) {
      let startHour = startDate.getHours()
      let endHour = endDate.getHours()
      let days = endDate.getDate() - startDate.getDate()
      let hours = Math.ceil(endHour - startHour)
      if (startHour > endHour) {
        days--
        hours = Math.ceil((24 - startHour) + endHour)
      }

      //เพิ่มวันถ้าเกิน 8 ชม / คืนรถเกิน 14.00 
      if (hours > 8 || endHour > 14) {
        days++
        hours = 0
      }
      return { days: days, hours: hours }
    }
    return { days: 0, hours: 0 }
  }

  async calPrice(day: number, hour: number, carId: number) {
    const car = await this.prisma.cars.findUnique({ where: { id: carId } })
    if (car == null) {
      return 0
    }
    const price = (car.perDayRentRate * day) + (car.perHourRentRate * hour)
    return price;
  }

  async createRentRequest(data: CreateRentRequestDto) {
    const startDate = new Date(data.startDate)
    const endDate = new Date(data.endDate)

    if (startDate < new Date() || endDate < new Date()) {
      return "Start date and End date cannot be the past time"
    }

    if (data.userId == null) {
      throw new Error()
    }

    if (data.carId == null) {
      throw new Error()
    }

    const { days, hours } = this.calDayAndHour(startDate, endDate)
    const price = await this.calPrice(days, hours, data.carId)
    const createData = {
      startDate: startDate,
      endDate: endDate,
      hour: hours,
      day: days,
      price: price,
      carId: data.carId,
      userId: data.userId,
      approvalStatusId: "pending"
    };

    try {
      const rent = await this.prisma.carRentApproval.create({
        data: createData
      })

      return "Rent Success"
    } catch (error) {
      console.error("Create car rent history failed:", error)
      throw error
    }
  }

  async findAll() {
    return await this.prisma.carRentApproval.findMany({
      include: {
        cars: {
          select: {
            id: true,
            name: true,
          }
        }, users: {
          select: {
            id: true,
            name: true
          }
        }, approvalStatus: true
      },
      orderBy: {
        id: 'asc'
      }
    });
  }

  async findUserRentApproval(id: number) {
    return await this.prisma.carRentApproval.findMany({
      where: { userId: id },
      include: { users: true, cars: true, approvalStatus: true }
    });
  }

  async findAllStatus() {
    const status = await this.prisma.approvalStatus.findMany()
    return status;
  }

  async changeApprovalStatus(changeStatusDto: ChangeStatusDto) {
    const data = await this.prisma.carRentApproval.findUnique({ where: { id: changeStatusDto.id } })
    if (data == null) {
      return "Data not found"
    }

    await this.prisma.carRentApproval.update({ data: { approvalStatusId: changeStatusDto.status }, where: { id: changeStatusDto.id } })

    return { message: "Change Status Success" }
  }

  async remove(where: Prisma.CarRentApprovalWhereUniqueInput): Promise<CarRentApproval> {
    try {
      const removeRentApproval = this.prisma.carRentApproval.findUnique({ where });

      if (removeRentApproval == null) {
        throw new Error('Not Found')
      }
      return this.prisma.carRentApproval.delete({ where });
    } catch (error) {
      throw error
    }
  }
}
