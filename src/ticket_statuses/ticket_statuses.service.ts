

import { Injectable,NotFoundException,ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { UpdateTicketStatusDto } from './dto/update-ticket-status.dto.js';
import { CreateTicketStatusDto } from './dto/create-ticket-status.dto.js';

@Injectable()
export class TicketStatusesService {

    constructor(private readonly prisma:PrismaService){}

    async createTicketStatusTypes(createTicketStatusDto:CreateTicketStatusDto){

        const ticketStatus = await this.prisma.ticket_statuses.create({
            data:createTicketStatusDto
        });

        return {
            ...ticketStatus,
            id:ticketStatus.id.toString()
        };
    }

    async findTicketStatusTypes(id:string){

        const ticketStatus = await this.prisma.ticket_statuses.findUnique({
            where:{
                id:BigInt(id)
            }
        });
        
        if (!ticketStatus) {
            throw new NotFoundException('Ticket status not found');
        }

        return {
            ...ticketStatus,
            id: ticketStatus.id?.toString()
        };
    }



}

