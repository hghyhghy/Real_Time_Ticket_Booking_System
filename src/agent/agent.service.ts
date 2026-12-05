import { BadRequestException, Injectable, NotFoundException,} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';


@Injectable()

export class AgentService {

    constructor( private readonly prisma:PrismaService){}

    async verifyAgent(employeeId:number , code :string)
    {
        const agentSettings = await this.prisma.agent_settings.findFirst();

        if(!agentSettings){
            throw new NotFoundException('Agent Verification code not recognized');
        }
        if(agentSettings.agent_code !== code){
            throw new BadRequestException('Invalid agent code');
        }

        const employee = await this.prisma.employees.findUnique({
            where:{
                id : BigInt(employeeId),
            },
        });

        if (!employee) {
            throw new NotFoundException('Employee not found');
        }

        const updateEmployee = await this.prisma.employees.update({

            where : {
                id: BigInt(employeeId),
            },

            data : {
                is_irctc_agent : true,
            },

        });

        return {
            message: 'Employee marked as IRCTC agent',
            employee: {
                ...updateEmployee,
                id: updateEmployee.id.toString(),
        },
            };

    }

    async getAllAgents() { 
        const agents = await this.prisma.employees.findMany({
            where:{
                is_irctc_agent : true,
            },
        });
        return agents.map((agent) => ({
            ...agent,
            id: agent.id.toString(),
        }));
    }



}