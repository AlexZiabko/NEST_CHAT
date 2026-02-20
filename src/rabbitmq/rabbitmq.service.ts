import * as amqplib from 'amqplib';
import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';

@Injectable()
export class RabbitmqService implements OnModuleInit, OnModuleDestroy {
  private connection: any;
  private channel: any;
  public ready: Promise<void>;

  constructor() {
    this.ready = this.init();
  }

  private async init() {
    this.connection = await amqplib.connect('amqp://localhost:5672');
    this.channel = await this.connection.createChannel();
    console.log('✅ RabbitMQ connected');
  }

  async onModuleInit() {
    await this.ready;
  }

  async publish(queue: string, data: unknown) {
    if (!this.channel) throw new Error('Channel not initialized');
    await this.channel.assertQueue(queue, { durable: true });
    this.channel.sendToQueue(queue, Buffer.from(JSON.stringify(data)));
  }

  async consume(queue: string, cb: (msg: any) => void) {
    if (!this.channel) throw new Error('Channel not initialized');
    await this.channel.assertQueue(queue, { durable: true });
    await this.channel.consume(queue, (msg) => {
      if (!msg) return;
      cb(JSON.parse(msg.content.toString()));
      this.channel.ack(msg);
    });
  }

  async onModuleDestroy() {
    await this.channel?.close();
    await this.connection?.close();
    console.log('✅ RabbitMQ disconnected');
  }
}
