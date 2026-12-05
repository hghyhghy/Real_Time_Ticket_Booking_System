import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';

import { AgentLoginController } from './agent-login.controller.js';
import { AgentLoginService } from './agent-login.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: {
        expiresIn: '1d',
      },
    }),
  ],
  controllers: [AgentLoginController],
  providers: [AgentLoginService, PrismaService],
})
export class AgentLoginModule {}