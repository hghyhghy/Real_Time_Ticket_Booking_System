import { Test, TestingModule } from '@nestjs/testing';
import { TicketStatusesController } from './ticket_statuses.controller.js';
import { TicketStatusesService } from './ticket_statuses.service.js';

describe('TicketStatusesController', () => {
  let controller: TicketStatusesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TicketStatusesController],
      providers: [TicketStatusesService],
    }).compile();

    controller = module.get<TicketStatusesController>(TicketStatusesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
