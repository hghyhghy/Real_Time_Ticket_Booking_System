import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { EmployeeModule } from './employees/employees.module.js';
import { RedisModule } from './redis/redis,module.js';
import { AgentModule } from './agent/agent.module.js';
import { AgentLoginModule } from './agent-login/agent-login.module.js';
import { TicketTypeModule } from './ticket-type/ticket-type.module.js';
import { TrainTypeModule } from './train-type/train-type.module.js';
import { TicketStatusesModule } from './ticket_statuses/ticket_statuses.module.js';
import { TicketStatusesModule } from './ticket_statuses/ticket_statuses.module.js';

@Module({
  imports: [PrismaModule,EmployeeModule,RedisModule,AgentModule, AgentLoginModule, TicketTypeModule, TrainTypeModule, TicketStatusesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
