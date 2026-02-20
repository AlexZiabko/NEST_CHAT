import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Message } from './message.entity';
import { RabbitmqService } from 'src/rabbitmq/rabbitmq.service';

@Injectable()
export class MessagesService {
  constructor(
    @InjectRepository(Message)
    private repo: Repository<Message>,
    private rabbit: RabbitmqService,
  ) {}

  async create(user: string, text: string) {
    const message = this.repo.create({ user, text });
    const saved = await this.repo.save(message);

    await this.rabbit.publish('messages', saved);

    return saved;
  }

  findAll() {
    return this.repo.find({ order: { createdAt: 'DESC' } });
  }
}
