import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Message } from './message.entity';
import { MessagesService } from './messages.service';
import { MessagesController } from './messages.controller';

import { MessagesConsumer } from './messages.consumer';
import { WsGateway } from 'src/ws/ws.gateway';
import { RabbitmqModule } from 'src/rabbitmq/rabbitmq.module';

@Module({
  imports: [TypeOrmModule.forFeature([Message]), RabbitmqModule],
  providers: [MessagesService, MessagesConsumer, WsGateway],
  controllers: [MessagesController],
  exports: [MessagesService],
})
export class MessagesModule {}
