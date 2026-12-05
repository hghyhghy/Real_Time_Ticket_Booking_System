import { ConflictException, Injectable,NotFoundException} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateTrainTypeDto } from './dto/create-train-type.dto.js';
import { UpdateTrainTypeDto } from './dto/update-train-type.dto.js';
import { RedisService } from '../redis/redis.service.js';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { RediSearchLanguage } from 'redis';
import { map } from 'rxjs';


@Injectable()
export class TrainTypeService {

    constructor(
        
        private readonly prisma:PrismaService,
        private readonly redis:RedisService
    ){}

    async createTrainType(dto:CreateTrainTypeDto){

        const existingTrainType = await this.prisma.train_types.findFirst({
            where:{
                name:dto.name,
            },
        });
        if (existingTrainType) {
            throw new ConflictException(
                'Train type already exists',
            );
        }
        const trainType = await this.prisma.train_types.create({
            data:dto,
        });

        return {
            ...trainType,
            id:trainType.id.toString(),
        };
    }

    async findAllTrainTypes(){

        const cacheKey = 'train-types:all';
        
        const cachedTrainTypes = await this.redis.get(cacheKey);
        
        if (cachedTrainTypes) {
            console.log('Returning train types from Redis');
            return cachedTrainTypes;
        }
        const trianTypes = await this.prisma.train_types.findMany({
            orderBy : {
                created_at : 'desc',
            },
        }) ;

        const formattedTrainType =  trianTypes.map((traintype) => ({
            ...traintype,
            id:traintype.id.toString()
        }))

        await this.redis.set(cacheKey,formattedTrainType);
        return formattedTrainType;
    }

    async finOneTrainType(id:bigint){

            const cacheKey = `train-type:${id.toString()}`;
            const cachedTrainType  = await this.redis.get(cacheKey);

            if(cachedTrainType){
                console.log('Returning train type from Redis');
                return cachedTrainType;
            }
            const trainType = await this.prisma.train_types.findUnique({
                where: {id},
            });
            if (!trainType) {
                throw new NotFoundException(
                    'Train Type not found',
            );
            }
            const formattedTrainType = {
                    ...trainType,
                    id: trainType.id.toString(),                    
            };

            // store back in redis 
            await this.redis.set(cacheKey,formattedTrainType);

            return formattedTrainType;

    
    };

    async updateTrainType(id:bigint,dto:UpdateTrainTypeDto){
        const trainType = await this.prisma.train_types.update({
            where:{id},
            data : dto,
        });

        await this.redis.delete(`train-type:${id.toString()}`);

        await this.redis.delete('train-types:all');

        return {
            ...trainType,
            id:trainType.id.toString()
        };
    }

    async removeTrainType(id:bigint){
        
        
        const trainType = await this.prisma.train_types.delete({
            where:{id},
        });
        
        await this.redis.delete(`train-type:${id.toString()}`);

        await this.redis.delete('train-types:all');

        return {
            message:
                'Train Type deleted successfully',
        };
    }

    // function to remove multiple trains at a same time 
    async removeMultipleTrainType(ids:string[]){
        const trainId = ids.map((id) =>  BigInt(id));
        
        const result = await this.prisma.train_types.deleteMany({
            where: {
                id :{
                    in:trainId,
                },
            },
        });

        // invalidate the list of the cache 

        await Promise.all(ids.map((id) =>  this.redis.delete(`train-type:${id}`)));

        await this.redis.delete('train-types:all');

        return {
            message: `${result.count} train types deleted successfully`,
            deletedCount: result.count,
        };

    }
}
