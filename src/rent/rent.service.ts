import { Injectable } from '@nestjs/common';
import { CarRentApproval, Prisma } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { ChangeStatusDto, CreateRentRequestDto } from './dtos/rent.dto.js';

@Injectable()
export class RentService {
  constructor(private readonly prisma: PrismaService) { }

  calDayAndHour(startDate: Date, endDate: Date) {
    if (startDate && endDate) {
      const diffMs = endDate.getTime() - startDate.getTime()

      if (diffMs <= 0) {
        return { days: 0, hours: 0 }
      }

      // คำนวณระยะเวลาทั้งหมดเป็นชั่วโมง และปัดขึ้น
      const totalHours = Math.ceil(diffMs / (1000 * 60 * 60))

      let days = Math.floor(totalHours / 24)
      let hours = totalHours % 24

      const endHour = endDate.getHours()

      // เพิ่มวันถ้าเกิน 8 ชม. / คืนรถเกิน 14.00
      if ((hours > 8 || endHour >= 14) && hours !== 0) {
        days++
        hours = 0
      }

      return { days, hours }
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

  async getBrandCount() {
    const result = await this.prisma.$queryRaw`
    SELECT
      brn."name",
      COUNT(*)::INTEGER AS count
    FROM "CarRentApproval" cra
    JOIN "Cars" c
      ON cra."carId" = c.id
      JOIN "Brands" brn
      ON c."brandId" = brn."id"
    GROUP BY brn."id", brn."name"
  `;

    return result;
  }

  async getCountryCount() {
    const result = await this.prisma.$queryRaw`
    SELECT
      cou."name",
      COUNT(*)::INTEGER AS count
    FROM "CarRentApproval" cra
    JOIN "Cars" c
      ON cra."carId" = c.id
      JOIN "Countries" cou
      ON c."countryId" = cou."id"
    GROUP BY cou."id", cou."name"
  `;

    return result;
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
