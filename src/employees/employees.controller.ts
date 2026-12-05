import { Body,Controller,Delete,Get,Param,Patch,Post } from "@nestjs/common";
import { EmployeeService } from "./employees.service.js";
import { CreateEmployeeDto } from "./dto/create-employee.dto.js";
import { UpdateEmployeeDto } from "./dto/update-employee.dto.js";

@Controller('employees')
export class EmployeeController{

    constructor(private readonly employeeService:EmployeeService){}

    @Post()
    async createEmployee(@Body() createEmployeeDto: CreateEmployeeDto ){
        return this.employeeService.createEmployee(createEmployeeDto);
    }

    @Get()
    async findAll(){
        return this.employeeService.getAllEmployees();
    }

    @Get(':id')
    async findEmployeeById(@Param('id') id:string){
        return this.employeeService.getEmployeeById(Number(id));

    }

    @Patch(':id')
    async updateEmployees(@Param('id') id:string , @Body() updateEmployeeDto : UpdateEmployeeDto){

        return this.employeeService.updateEmployees(Number(id),updateEmployeeDto);
    }

    @Delete('id')
    async removeEmployee(@Param('id') id:string){
        return this.employeeService.deleteEmployee(Number(id));
    }

}