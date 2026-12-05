import { Body, Controller, Get, Param, Patch} from '@nestjs/common';
import { AgentService } from './agent.service.js';
import { VerifyAgentDto } from './dto/verify-agent.dto.js';

@Controller('agents')
export class AgentController{

    constructor(private readonly agentService:AgentService){}

    @Patch(':id/verify')
    async verifyAgent( @Param('id') id:string , @Body() dto : VerifyAgentDto){
        return this.agentService.verifyAgent(Number(id),dto.code);
    }

    @Get()
    async getAllAgents(){
        return this.agentService.getAllAgents();
    }
}