import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './user/user.module';
import { User } from './user/user.entity';
import { SchoolClass } from './school-classes/school-classes.entity';
import { SchoolClassesModule } from './school-classes/school-classes.module';


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost', // or your DB host
      port: 3306,
      username: 'root',
      password: '123456',
      database: 'thequiz',
      entities: [User,SchoolClass],
      synchronize: true, // ⚠️ Only for development
      
      logging: true,     // optional, for query logs
    }),
    UserModule,
    SchoolClassesModule,
     // 👈 Import your User module
  ],
})
export class AppModule {}
