import { Test, TestingModule } from '@nestjs/testing';
import { AgentLoginController } from './agent-login.controller.js';
import { AgentLoginService } from './agent-login.service.js';

describe('AgentLoginController', () => {
  let controller: AgentLoginController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AgentLoginController],
      providers: [AgentLoginService],
    }).compile();

    controller = module.get<AgentLoginController>(AgentLoginController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
