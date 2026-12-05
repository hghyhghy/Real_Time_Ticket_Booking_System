import { Test, TestingModule } from '@nestjs/testing';
import { AgentLoginService } from './agent-login.service.js';

describe('AgentLoginService', () => {
  let service: AgentLoginService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AgentLoginService],
    }).compile();

    service = module.get<AgentLoginService>(AgentLoginService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
