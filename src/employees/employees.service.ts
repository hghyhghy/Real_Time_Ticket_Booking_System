
import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service.js";
import { RedisService } from "../redis/redis.service.js";
import { CreateEmployeeDto } from "./dto/create-employee.dto.js";
import { UpdateEmployeeDto } from "./dto/update-employee.dto.js";

@Injectable()
export class EmployeeService {

    constructor(
        private readonly prisma: PrismaService,
        private readonly redisService: RedisService
    ) {}


    async createEmployee(createEmployeeDto: CreateEmployeeDto) {

        const employee = await this.prisma.employees.create({
            data: {
                first_name: createEmployeeDto.first_name,
                last_name: createEmployeeDto.last_name,
                email: createEmployeeDto.email,
                department: createEmployeeDto.department,
                designation: createEmployeeDto.designation,
                salary: createEmployeeDto.salary,
            },
        });

        // Invalidate employee list cache
        await this.redisService.delete("employees:all");

        return {
            ...employee,
            id: employee.id.toString(),
        };
    }


    async updateEmployees(
        id: number,
        updateEmployeeDto: UpdateEmployeeDto
    ) {

        const employee = await this.prisma.employees.update({
            where: { id: BigInt(id) },
            data: updateEmployeeDto,
        });

        // Invalidate individual employee cache
        await this.redisService.delete(`employee:${id}`);

        // Invalidate employee list cache
        await this.redisService.delete("employees:all");

        return {
            ...employee,
            id: employee.id.toString(),
        };
    }


    async deleteEmployee(id: number) {

        const employee = await this.prisma.employees.delete({
            where: { id: BigInt(id) },
        });

        // Invalidate individual employee cache
        await this.redisService.delete(`employee:${id}`);

        // Invalidate employee list cache
        await this.redisService.delete("employees:all");

        return {
            message: "Employee deleted successfully",
            employee: {
                ...employee,
                id: employee.id.toString(),
            },
        };
    }

    // GET EMPLOYEE BY ID
    async getEmployeeById(id: number) {

        const cacheKey = `employee:${id}`;

        // Check Redis cache
        const cachedEmployee = await this.redisService.get(cacheKey);

        if (cachedEmployee) {
            console.log("Redis Cache HIT");
            return cachedEmployee;
        }

        console.log("Redis Cache MISS");

        // Fetch employee from MySQL using Prisma
        const employee = await this.prisma.employees.findUnique({
            where: { id: BigInt(id) },
        });

        if (!employee) {
            throw new NotFoundException("Employee not found");
        }

        const result = {
            ...employee,
            id: employee.id.toString(),
        };

        // Store employee in Redis for 5 minutes
        await this.redisService.set(cacheKey, result, 300);

        return result;
    }

    
    async getAllEmployees() {

        const cacheKey = "employees:all";

        // Check Redis cache
        const cachedEmployees = await this.redisService.get(cacheKey);

        if (cachedEmployees) {
            console.log("Redis Cache HIT");
            return cachedEmployees;
        }

        console.log("Redis Cache MISS");

        // Fetch employees from MySQL
        const employees = await this.prisma.employees.findMany();

        const result = employees.map(employee => ({
            ...employee,
            id: employee.id.toString(),
        }));

        // Store employee list in Redis for 5 minutes
        await this.redisService.set(cacheKey, result, 300);

        return result;
    }
}
