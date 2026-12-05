import { Test, TestingModule } from '@nestjs/testing';
import { TicketStatusesService } from './ticket_statuses.service.js';

describe('TicketStatusesService', () => {
  let service: TicketStatusesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TicketStatusesService],
    }).compile();

    service = module.get<TicketStatusesService>(TicketStatusesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
