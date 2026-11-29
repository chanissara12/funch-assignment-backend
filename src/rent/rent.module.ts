import { Module } from '@nestjs/common';
import { RentService } from './rent.service.js';
import { RentController } from './rent.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [RentController],
  providers: [RentService],
})
export class RentModule {}
