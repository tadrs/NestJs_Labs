import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { Course } from './entities/course.entity';

@Injectable()
export class CoursesService {
  static courses: Course[] = [];
  static courseAutoId = 1;

  constructor(
    @Inject('ACADEMY_CONFIG') private readonly config: any,
  ) {
    console.log(`[CoursesService] Connected to config: ${this.config.title} v${this.config.version}`);
  }

  create(createCourseDto: CreateCourseDto): Course {
    const newCourse: Course = {
      id: CoursesService.courseAutoId++,
      ...createCourseDto,
      students: [],
    };
    CoursesService.courses.push(newCourse);
    return newCourse;
  }

  findAll(): Course[] {
    return CoursesService.courses;
  }

  findOne(id: number): Course {
    const course = CoursesService.courses.find((c) => c.id === id);
    if (!course) {
      throw new NotFoundException(`course with id ${id} not found`);
    }
    return course;
  }

  update(id: number, updateCourseDto: UpdateCourseDto): Course {
    const course = this.findOne(id);
    Object.assign(course, updateCourseDto);
    return course;
  }

  remove(id: number) {
    const courseIndex = CoursesService.courses.findIndex((c) => c.id === id);
    if (courseIndex === -1) {
      throw new NotFoundException(`course with id ${id} not found`);
    }
    CoursesService.courses.splice(courseIndex, 1);
    return { message: 'course removed successfully' };
  }
}