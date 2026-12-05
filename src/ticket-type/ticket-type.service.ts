
import { Injectable,NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateTicketTypeDto } from './dto/create-ticket-type.dto.js';
import { UpdateTicketTypeDto } from './dto/update-ticket-type.dto.js';
import { RedisService } from '../redis/redis.service.js';

@Injectable()
export class TicketTypeService {

    constructor(
        
        private readonly prisma:PrismaService,
        private readonly redis:RedisService
        
    ){}

    async create( createTicketTypeDto : CreateTicketTypeDto){
        const ticketType = await  this.prisma.ticket_types.create({
            data: createTicketTypeDto,
        });

        return { 
            ...ticketType,
            id:ticketType.id.toString()
        };
    }

    async findAll(){
        return this.prisma.ticket_types.findMany({
            orderBy: {
                created_at : 'desc',
            },
        });
    }

    async findOne(id:BigInt){

        const cacheKey = `ticket-type:${id.toString()}`;

        const cachedTciketType  = await this.redis.get(cacheKey);

        const ticketType = await this.prisma.ticket_types.findUnique({
            where: {
                id:Number(id),

            },
        });

        if (!ticketType) {
            throw new NotFoundException(
                'Ticket Type Not Found',
            );
        }

        const formattedTicketType = {
            ...ticketType,
            id: ticketType.id.toString()
        };
        
        await this.redis.set(cacheKey,formattedTicketType);

        return formattedTicketType;

    }

    async update( id:BigInt ,  dto:UpdateTicketTypeDto){
        const ticketType = await this.prisma.ticket_types.update({
            where: {
                id : Number(id)
            },
            data:dto
        });

        await this.redis.delete(`ticket-type:${id.toString()}`);
        await this.redis.delete('ticket-types:all');

        return {
            ...ticketType,
            id:ticketType.id.toString(),
        };

    }

    async remove(id:BigInt){
        const ticketType = await this.prisma.ticket_types.delete({
            where: {
                id:Number(id),
            },
            
        });
        
        await this.redis.delete(`ticket-type:${id.toString()}`);
        await this.redis.delete('ticket-types:all');

        return {
            message:
                'Train Type deleted successfully',
        };
    }

    // function to remove multiple tickets at a same time 
    async removeMultipleTickets(ids:string[]){
        const ticketId = ids.map((id)=>BigInt(id));

        const result = await this.prisma.ticket_types.deleteMany({
            where: {
                id:{
                    in:ticketId,
                },
            },
        });

        await Promise.all(ids.map((id) =>  this.redis.delete(`ticket-type:${id}`)));

        await this.redis.delete('ticket-types:all');


        return {
            message: `${result.count} ticket types deleted successfully`,
            deletedCount: result.count,
        };
    }
}
