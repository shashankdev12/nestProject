import { Injectable } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SchoolClass } from './school-classes.entity';

@Injectable()
export class SchoolClassesService {

    constructor(
        @InjectRepository(SchoolClass)
        private schoolRepository: Repository<SchoolClass>,
      ) {}

    async findAll(): Promise<SchoolClass[]> {
        const classes = await this.schoolRepository.find();
        console.log('Fetched users from DB:', classes);
        return classes;
      }
}
