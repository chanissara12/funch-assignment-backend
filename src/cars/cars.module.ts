import { Module } from '@nestjs/common';
import { CarsService } from './cars.service.js';
import { CarsController } from './cars.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { CloudinaryModule } from '../cloudinary/cloudinary.module.js';
import { ImageModule } from '../image/image.module.js';

@Module({
  imports: [PrismaModule, ImageModule, CloudinaryModule],
  controllers: [CarsController],
  providers: [CarsService],
})
export class CarsModule {}
