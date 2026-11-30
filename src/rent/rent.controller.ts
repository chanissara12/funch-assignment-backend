import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { RentService } from './rent.service.js';
import type { ChangeStatusDto, CreateRentRequestDto } from './dtos/rent.dto.js';

@Controller('rent')
export class RentController {
  constructor(private readonly rentService: RentService) { }

  @Post()
  createRentRequest(@Body() createRentRequestDto: CreateRentRequestDto) {
    return this.rentService.createRentRequest(createRentRequestDto);
  }

  @Get()
  findAll() {
    return this.rentService.findAll();
  }
  
  @Get('status')
  findAllStatus() {
    return this.rentService.findAllStatus();
  }

  @Get('brand-count')
  getBrandCount() {
    return this.rentService.getBrandCount();
  }

  @Get('country-count')
  getCountryCount() {
    return this.rentService.getCountryCount();
  }

  @Get(':id')
  findUserRentApproval(@Param('id', ParseIntPipe) id: number) {
    return this.rentService.findUserRentApproval(id);
  }

  @Patch('status')
  changeApprovalStatus(@Body() changeStatusDto: ChangeStatusDto) {
    return this.rentService.changeApprovalStatus(changeStatusDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.rentService.remove({ id });
  }
}
