import { Injectable, OnModuleInit } from '@nestjs/common';
import { RabbitmqService } from '../rabbitmq/rabbitmq.service';
import { WsGateway } from 'src/ws/ws.gateway';

@Injectable()
export class MessagesConsumer implements OnModuleInit {
  constructor(
    private rabbit: RabbitmqService,
    private wsGateway: WsGateway,
  ) {}

  async onModuleInit() {
    await this.rabbit.consume('messages', (msg) => {
      console.log('📥 Received from RabbitMQ:', msg);

      this.wsGateway.emitMessage(msg);
    });
  }
}
