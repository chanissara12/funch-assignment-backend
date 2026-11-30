import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { CarsModule } from './cars/cars.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module.js';
import { AuthModule } from './auth/auth.module.js';
import { AuthenticationModule } from '@nestjs/authentication';
import { RentModule } from './rent/rent.module.js';
import { CloudinaryModule } from './cloudinary/cloudinary.module.js';
import { ImageController } from './image/image.controller.js';
import { ImageModule } from './image/image.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'funch-assignment-backend',
    }),
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    AuthenticationModule.forRoot({
      globalGuard: false,
    }),
    CarsModule,
    PrismaModule,
    UsersModule,
    AuthModule,
    RentModule,
    CloudinaryModule,
    ImageModule
  ],
  controllers: [AppController, ImageController],
  providers: [AppService],
})
export class AppModule { }
