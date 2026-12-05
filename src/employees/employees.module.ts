import { Module } from '@nestjs/common';
import { EmployeeController } from './employees.controller.js';
import { EmployeeService } from './employees.service.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module(
    {

        imports: [PrismaModule],
        controllers: [EmployeeController],
        providers: [EmployeeService],
    }
)

export class EmployeeModule{};