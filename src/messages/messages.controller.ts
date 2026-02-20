import { Controller, Post, Body, Get } from '@nestjs/common';
import { MessagesService } from './messages.service';

@Controller('messages')
export class MessagesController {
  constructor(private service: MessagesService) {}

  @Post()
  create(@Body() body: { user: string; text: string }) {
    return this.service.create(body.user, body.text);
  }

  @Get()
  getAll() {
    return this.service.findAll();
  }
}
