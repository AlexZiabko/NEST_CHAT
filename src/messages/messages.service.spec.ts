import { Test, TestingModule } from '@nestjs/testing';
import { MessagesService } from './messages.service';
import { RabbitmqService } from '../rabbitmq/rabbitmq.service';

describe('MessagesService', () => {
  let service: MessagesService;
  let rabbit: RabbitmqService;

  const mockRepo = {
    create: jest.fn().mockImplementation((msg) => msg),
    save: jest.fn().mockImplementation(async (msg) => ({ ...msg, id: 1 })),
  };

  const mockRabbit = {
    publish: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MessagesService,
        { provide: RabbitmqService, useValue: mockRabbit },
        { provide: 'MessageRepository', useValue: mockRepo },
      ],
    }).compile();

    service = module.get<MessagesService>(MessagesService);
    rabbit = module.get<RabbitmqService>(RabbitmqService);
  });

  it('should create a message and publish to RabbitMQ', async () => {
    const data = await service.create('Alice', 'Hello RabbitMQ');

    expect(mockRepo.create).toHaveBeenCalledWith({
      user: 'Alice',
      text: 'Hello RabbitMQ',
    });
    expect(mockRepo.save).toHaveBeenCalled();
    expect(mockRabbit.publish).toHaveBeenCalledWith('messages', {
      user: 'Alice',
      text: 'Hello RabbitMQ',
      id: 1,
    });
    expect(data.id).toBe(1);
  });
});
