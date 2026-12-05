import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { TrainTypeService } from './train-type.service.js';
import { CreateTrainTypeDto } from './dto/create-train-type.dto.js';
import { UpdateTrainTypeDto } from './dto/update-train-type.dto.js';

@Controller('train-type')
export class TrainTypeController {
  constructor(private readonly trainTypeService: TrainTypeService) {}


  @Post()
  async createTicketTypes(@Body() dto:CreateTrainTypeDto){
    return this.trainTypeService.createTrainType(dto);
  }

  @Get()
  async findAllTrainTypes(){
    return this.trainTypeService.findAllTrainTypes();
  }

  @Get(':id')
  async findOneTrainType(@Param('id') id:string){
    return this.trainTypeService.finOneTrainType(BigInt(id));
  }

  @Patch(':id')
  async updateTrainType(@Param('id') id:string, @Body() dto:UpdateTrainTypeDto){
    return this.trainTypeService.updateTrainType(BigInt(id),dto);
  }

  // code for removing the traintypes

  @Delete(':id')
  async removeTrainType(@Param('id') id:string){
    return this.trainTypeService.removeTrainType(BigInt(id));
  }


  
}
