import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { QuestionsClass1Service } from './questions-class1.service';
import { QuestionsClass1 } from './questions-class1.entity';

@Controller('questions-class1')
export class QuestionsClass1Controller {
  constructor(
    private readonly questionsClass1Service: QuestionsClass1Service,
  ) {}

  @Get()
  findAll(): Promise<QuestionsClass1[]> {
    return this.questionsClass1Service.findAll();
  }

  @Get('top10')
  findTop10(): Promise<QuestionsClass1[]> {
    return this.questionsClass1Service.findTop10();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<QuestionsClass1> {
    return this.questionsClass1Service.findOne(+id);
  }

  @Post()
  create(@Body() data: Partial<QuestionsClass1>): Promise<QuestionsClass1> {
    return this.questionsClass1Service.create(data);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() data: Partial<QuestionsClass1>,
  ): Promise<QuestionsClass1> {
    return this.questionsClass1Service.update(+id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.questionsClass1Service.remove(+id);
  }
}
