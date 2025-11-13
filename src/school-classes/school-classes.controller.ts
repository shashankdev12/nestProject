import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { SchoolClassesService } from './school-classes.service';

@Controller('school-classes')
export class SchoolClassesController {
    constructor(private readonly schoolClassesService: SchoolClassesService) {}

  @Get()
  async findAll() {
    return this.schoolClassesService.findAll();
  }

  @Post("SaveSchoolClass")
  async create(@Body() body)
  {
    return this.schoolClassesService.createSchoolClass(body);
  }
}
