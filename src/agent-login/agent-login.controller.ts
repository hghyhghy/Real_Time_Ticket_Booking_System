import { Body, Controller, Post } from '@nestjs/common';
import { AgentLoginService } from './agent-login.service.js';
import { AgentLoginDto } from './dto/agent-login.dto.js';

@Controller('agent-login')
export class AgentLoginController {
  constructor(private readonly agentLoginService: AgentLoginService) {}

  @Post('login')
  async agentLogin(@Body() dto:AgentLoginDto){
    return this.agentLoginService.agentLogin(dto.email,dto.code);
  }
}
