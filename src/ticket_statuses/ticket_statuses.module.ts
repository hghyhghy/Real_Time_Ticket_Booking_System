import { Module } from '@nestjs/common';
import { TicketStatusesService } from './ticket_statuses.service.js';
import { TicketStatusesController } from './ticket_statuses.controller.js';

@Module({
  controllers: [TicketStatusesController],
  providers: [TicketStatusesService],
})
export class TicketStatusesModule {}
