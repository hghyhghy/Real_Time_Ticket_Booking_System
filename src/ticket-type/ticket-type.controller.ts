import { Body, Controller, Delete, Get, Param, Patch, Post} from '@nestjs/common';
import { TicketTypeService } from './ticket-type.service.js';
import { CreateTicketTypeDto } from './dto/create-ticket-type.dto.js';
import { UpdateTicketTypeDto } from './dto/update-ticket-type.dto.js';

@Controller('ticket-type')
export class TicketTypeController {
  constructor(private readonly ticketTypeService: TicketTypeService) {}

  @Post()
  async create(@Body() dto:CreateTicketTypeDto){
    return this.ticketTypeService.create(dto);
  }

  @Get()
  async findAll(){
    return this.ticketTypeService.findAll();
  }  

  @Get(':id')
  async findOne(@Param('id') id :string){
    return this.ticketTypeService.findOne(BigInt(id))
  }

  @Patch(':id')
  async updateTicket( @Param('id') id:string , @Body() dto:UpdateTicketTypeDto){
    return this.ticketTypeService.update(BigInt(id),dto);
  }

  @Delete(':id')
  async removeTicket( @Param('id') id:string){
    return this.ticketTypeService.remove(BigInt(id));
  }
}
