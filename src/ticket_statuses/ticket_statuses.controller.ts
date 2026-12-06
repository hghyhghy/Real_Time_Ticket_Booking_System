import { Controller, Post, Get, Patch, Delete, Body, Param,ParseIntPipe} from '@nestjs/common';
import { TicketStatusesService } from './ticket_statuses.service.js';

@Controller('ticket-statuses')
export class TicketStatusesController {
  constructor(private readonly ticketStatusesService: TicketStatusesService) {}
}
