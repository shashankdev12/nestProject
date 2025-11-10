// src/database/mysql.service.ts
import { Injectable, OnModuleInit } from '@nestjs/common';
import * as mysql from 'mysql2/promise';

@Injectable()
export class MysqlService implements OnModuleInit {
  private connection: mysql.Connection;

  async onModuleInit() {
    this.connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '123456',
      database: 'thequiz',
    });
    console.log('✅ Connected to MySQL');
  }

  getConnection(): mysql.Connection {
    return this.connection;
  }
}
