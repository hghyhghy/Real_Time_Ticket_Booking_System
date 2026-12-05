import { Injectable } from '@nestjs/common';
import { BadRequestException,UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AgentLoginService {

    constructor(
        private readonly prisma:PrismaService,
        private readonly jwtService:JwtService
    ){}

    async agentLogin(email:string,code:string){

        const employee = await this.prisma.employees.findUnique({

            where: {
                email : email,
            },
            
        });

        if (!employee) {
            throw new UnauthorizedException('Invalid credentials');
        }
        if(!employee.is_irctc_agent){
            throw new UnauthorizedException('You are not an agent to login');
        }

        const settings = await this.prisma.agent_settings.findFirst();
        if (!settings) {
            throw new BadRequestException(
            'Agent code not configured',
            );
        }

        if (settings.agent_code !== code) {
            throw new UnauthorizedException(
            'Invalid credentials',
            );
        }

        const payload = {
            sub: employee.id.toString(),
            email: employee.email,
            role: 'AGENT',
        };

        const token = await this.jwtService.signAsync(
            payload,
        );

        return {
            access_token: token,
            employee: {
                id: employee.id.toString(),
                first_name: employee.first_name,
                last_name: employee.last_name,
                email: employee.email,
            },
        };
        
    }
}
