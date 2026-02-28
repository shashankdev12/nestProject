import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './user/user.module';
import { User } from './user/user.entity';
import { SchoolClass } from './school-classes/school-classes.entity';
import { SchoolClassesModule } from './school-classes/school-classes.module';
import { SubjectsModule } from './subjects/subjects.module';
import { Subject } from './subjects/entities/subject.entity';
import { AuthModule } from './auth/auth.module';
import { QuestionsModule } from './questions/questions.module';
import { QuestionsClass1Module } from './questions-class1/questions-class1.module';



@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost', // or your DB host
      port: 3306,
      username: 'root',
      password: '123456',
      database: 'thequiz',
      entities: [User,SchoolClass,Subject],
      synchronize: false, // ⚠️ Only for development
      timezone: 'Z',
      logging: true,     // optional, for query logs
    }),
    UserModule,
    SchoolClassesModule,
    SubjectsModule,
    AuthModule,
    QuestionsModule,
    QuestionsClass1Module,
  ],
  
})
export class AppModule {}
