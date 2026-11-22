import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { CarsService } from './cars.service.js';
import { Prisma } from '../generated/prisma/client.js';
import { Public } from '@nestjs/authentication';

@Controller('cars')
export class CarsController {
  constructor(private readonly carsService: CarsService) {}

  @Public()
  @Post()
  create(@Body() data: Prisma.CarsCreateInput) {
    return this.carsService.create(data);
  }

  @Get()
  findAll() {
    return this.carsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.carsService.findOne({ id });
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() data: Prisma.CarsUpdateInput) {
    return this.carsService.update({ id }, data);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.carsService.remove({ id });
  }
}
