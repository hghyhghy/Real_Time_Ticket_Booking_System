import { Module } from '@nestjs/common';
import { TrainTypeService } from './train-type.service.js';
import { TrainTypeController } from './train-type.controller.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Module({
  controllers: [TrainTypeController],
  providers: [TrainTypeService,PrismaService],
  exports:[TrainTypeService]
})
export class TrainTypeModule {}
