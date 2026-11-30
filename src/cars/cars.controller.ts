import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, Query, UseInterceptors, UploadedFile } from '@nestjs/common';
import { CarsService } from './cars.service.js';
import { Prisma } from '../generated/prisma/client.js';
import { Public } from '@nestjs/authentication';
import type { CreateCarDto, UpdateCarDto } from './dto/cars.dto.js';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('cars')
export class CarsController {
  constructor(private readonly carsService: CarsService) { }
  @Post()
  @UseInterceptors(FileInterceptor('img'))
  create(
    @Body('car') car: string,
    @UploadedFile() img: Express.Multer.File,
  ) {
    const carData: CreateCarDto = JSON.parse(car)
    return this.carsService.create(carData, img)
  }
  
  @Get()
  findAll(@Query('brandId') brandId?: string, @Query('countryId') countryId?: string) {
    return this.carsService.findAll({ brandId, countryId });
  }

  @Get('/brand')
  findAllBrand() {
    return this.carsService.findAllBrand();
  }

  @Get('/country')
  findAllCountry() {
    return this.carsService.findAllCountry();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.carsService.findOne({ id });
  }

  @Patch()
  @UseInterceptors(FileInterceptor('img'))
  update(
    @Body('car') car: string,
    @UploadedFile() img?: Express.Multer.File,
  ) {
    const carData: UpdateCarDto = JSON.parse(car)
    return this.carsService.update(carData, img);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.carsService.remove({ id });
  }
}
