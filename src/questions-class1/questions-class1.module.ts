import { Module } from '@nestjs/common';
import { QuestionsClass1Controller } from './questions-class1.controller';
import { QuestionsClass1Service } from './questions-class1.service';
import { MysqlService } from '../database/mysql.service';

@Module({
  controllers: [QuestionsClass1Controller],
  providers: [QuestionsClass1Service, MysqlService],
})
export class QuestionsClass1Module {}
