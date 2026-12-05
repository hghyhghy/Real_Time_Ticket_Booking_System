import { Module } from '@nestjs/common';
import { TicketTypeService } from './ticket-type.service.js';
import { TicketTypeController } from './ticket-type.controller.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Module({
  controllers: [TicketTypeController],
  providers: [TicketTypeService,PrismaService],
  exports : [ TicketTypeService]
})
export class TicketTypeModule {}
