import { Module } from '@nestjs/common';
// import { ImageService } from './image.service.js';
import { ImageController } from './image.controller.js';
import { CloudinaryModule } from '../cloudinary/cloudinary.module.js';

@Module({
  imports: [CloudinaryModule],
  controllers: [ImageController],
  // providers: [ImageService],
})
export class ImageModule {}
