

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

    async findAllTicketStatusTypes(){

        const allTicketStatus = await this.prisma.ticket_statuses.findMany({
            orderBy : {
                id:'asc'
            }
        });
        
        if (!allTicketStatus) {
            throw new NotFoundException('Ticket status not found');
        }

        return allTicketStatus.map(status => ({
            ...status,
            id: status.id.toString()
        }));
    }

    async findOneTicketStatus(id:string) {

        const singleTicketStatus = await this.prisma.ticket_statuses.findUnique({
            where : {
                id:BigInt(id)
            }
        });

        if (!singleTicketStatus) {
            throw new NotFoundException(
                `Ticket status with ID ${id} not found`
            );
        }

        return {
            ...singleTicketStatus,
            id: singleTicketStatus.id.toString()
        };
    }

    async update( id: string, updateTicketStatusDto: UpdateTicketStatusDto) {

        await this.findOneTicketStatus(id);

        try {

            const updatedStatus = await this.prisma.ticket_statuses.update({
                where: {
                    id: BigInt(id)
                },
                data: updateTicketStatusDto
            });

            return {
                ...updatedStatus,
                id: updatedStatus.id.toString()
            };

        } catch (error) {

            if (error?.code === 'P2002') {
                throw new ConflictException(
                    'Ticket status code already exists'
                );
            }

            throw error;
        }
    }

    async remove(id: string) {

        await this.findOneTicketStatus(id);

        await this.prisma.ticket_statuses.delete({
            where: {
                id: BigInt(id)
            }
        });

        return {
            message: 'Ticket status deleted successfully'
        };
    }

}

