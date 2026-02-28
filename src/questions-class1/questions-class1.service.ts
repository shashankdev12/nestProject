import { Injectable } from '@nestjs/common';
import { MysqlService } from '../database/mysql.service';
import { QuestionsClass1 } from './questions-class1.entity';

@Injectable()
export class QuestionsClass1Service {
  constructor(private readonly mysqlService: MysqlService) {}

  async findAll(): Promise<QuestionsClass1[]> {
    const connection = this.mysqlService.getConnection();
    const [rows] = await connection.query('SELECT * FROM questions_class1');
    return rows as QuestionsClass1[];
  }

  async findTop10(): Promise<QuestionsClass1[]> {
    const connection = this.mysqlService.getConnection();
    const [rows] = await connection.query(
      'SELECT * FROM questions_class1 LIMIT 10',
    );
    return rows as QuestionsClass1[];
  }

  async findOne(id: number): Promise<QuestionsClass1> {
    const connection = this.mysqlService.getConnection();
    const [rows] = await connection.query(
      'SELECT * FROM questions_class1 WHERE id = ?',
      [id],
    );
    return (rows as QuestionsClass1[])[0];
  }

  async create(data: Partial<QuestionsClass1>): Promise<QuestionsClass1> {
    const connection = this.mysqlService.getConnection();
    const [result] = await connection.query(
      'INSERT INTO questions_class1 SET ?',
      data,
    );
    return this.findOne((result as any).insertId);
  }

  async update(
    id: number,
    data: Partial<QuestionsClass1>,
  ): Promise<QuestionsClass1> {
    const connection = this.mysqlService.getConnection();
    await connection.query('UPDATE questions_class1 SET ? WHERE id = ?', [
      data,
      id,
    ]);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const connection = this.mysqlService.getConnection();
    await connection.query('DELETE FROM questions_class1 WHERE id = ?', [id]);
  }
}
