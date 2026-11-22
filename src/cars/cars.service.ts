import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Cars, Prisma } from '../generated/prisma/client.js';

@Injectable()
export class CarsService {
  constructor(private readonly prisma: PrismaService) { }

  async create(data: Prisma.CarsCreateInput): Promise<Cars> {
    try {
      return this.prisma.cars.create({ data });
    } catch (error) {
      throw error
    }
  }

  async findAll(): Promise<Cars[]> {
    return this.prisma.cars.findMany();
  }

  async findOne(where: Prisma.CarsWhereUniqueInput): Promise<Cars | null> {
    try {     
      const car = this.prisma.cars.findUnique({ where });
      console.log(car);
      
      if (car == null) {
        throw new Error('Not Found')
      }

      return car
    } catch (error) {
      throw error
    }
    
  }

  async update(where: Prisma.CarsWhereUniqueInput, data: Prisma.CarsUpdateInput): Promise<Cars> {
    try {
      return this.prisma.cars.update({ data, where });
    } catch (error) {
      throw error
    }
  }

  async remove(where: Prisma.CarsWhereUniqueInput): Promise<Cars>  {
    try {
      const removeCar = this.prisma.cars.findUnique({ where });
      console.log(removeCar);
      
      if (removeCar == null) {
        throw new Error('Not Found')
      }
      return this.prisma.cars.delete({ where });
    } catch (error) {
      throw error
    }
  }
}
