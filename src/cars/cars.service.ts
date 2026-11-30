import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Brands, Cars, Countries, Prisma } from '../generated/prisma/client.js';
import { CreateCarDto, UpdateCarDto } from './dto/cars.dto.js';
import { CloudinaryService } from '../cloudinary/cloudinary.service.js';

@Injectable()
export class CarsService {
  constructor(private readonly prisma: PrismaService, private readonly cloudinary: CloudinaryService) { }

  async create(car: CreateCarDto, img: Express.Multer.File) {
    try {
      console.log(car, img);

      const result = await this.cloudinary.uploadFile(img)

      this.prisma.cars.create({
        data: {
          name: car.name,
          perHourRentRate: car.perHourRentRate,
          perDayRentRate: car.perDayRentRate,
          brands: {
            connect: { id: car.brandId }
          },
          countries: {
            connect: { id: car.countryId }
          },
          imgSrc: result.secure_url
        }
      })

      return { message: "Create Car Success" }
    } catch (error) {
      throw error
    }
  }

  async findAll(where: Prisma.CarsWhereInput): Promise<Cars[]> {
    return this.prisma.cars.findMany({ include: { countries: true, brands: true }, where });
  }

  async findAllBrand(): Promise<Brands[]> {
    return this.prisma.brands.findMany();
  }

  async findAllCountry(): Promise<Countries[]> {
    return this.prisma.countries.findMany();
  }

  async findOne(where: Prisma.CarsWhereUniqueInput): Promise<Cars | null> {
    try {
      const car = this.prisma.cars.findUnique({ where, include: { carRentApproval: true } });

      if (car == null) {
        throw new Error('Not Found')
      }

      return car
    } catch (error) {
      throw error
    }
  }

  async update(car: UpdateCarDto, img?: Express.Multer.File): Promise<Cars> {
    try {
      const data: Prisma.CarsUpdateInput = {
        name: car.name,
        perHourRentRate: car.perHourRentRate,
        perDayRentRate: car.perDayRentRate,
        brands: { connect: {id: car.brandId}},
        countries: { connect: {id: car.countryId}}
      }

      if (img) {
        const result = await this.cloudinary.uploadFile(img)
        data.imgSrc = result.secure_url
      }

      return this.prisma.cars.update({
        data,
        where: {
          id: car.id
        }
      });
    } catch (error) {
      throw error
    }
  }

  async remove(where: Prisma.CarsWhereUniqueInput) {
    try {
      const removeCar = this.prisma.cars.findUnique({ where });

      if (removeCar == null) {
        throw new Error('Not Found')
      }
      return this.prisma.cars.delete({ where });
    } catch (error) {
      throw error
    }
  }
}
