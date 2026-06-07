// src/user/user.service.ts
import { Injectable, Inject, ConflictException, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/createuser.dto';
import { UpdateUserDto } from './dto/updateuser.dto';
import { User } from './entities/user.entity';
import { CoursesService } from '../courses/courses.service';

@Injectable()
export class UsersService {
  static users: (User & { avatar?: string | null })[] = [];
  static userAutoId = 1;

  constructor(
    @Inject('APP_LOGGER') private readonly logger: any,
  ) {}

  create(createUserDto: CreateUserDto): User {
    this.logger.log(`trying to create user with email: ${createUserDto.email}`);
    
    const emailExists = UsersService.users.some((u) => u.email === createUserDto.email);
    if (emailExists) {
      throw new ConflictException('the email is already in use');
    }

    const newUser = {
      id: UsersService.userAutoId++,
      ...createUserDto,
      avatar: null, 
      courses: [],
    };

    UsersService.users.push(newUser);
    return newUser;
  }

  findAll(): User[] {
    return UsersService.users;
  }

  findOne(id: number): User {
    const user = UsersService.users.find((u) => u.id === id);
    if (!user) {
      throw new NotFoundException(`user with id ${id} not found`);
    }
    return user;
  }

  update(id: number, updateUserDto: UpdateUserDto): User {
    const user = this.findOne(id);

    if (updateUserDto.email && updateUserDto.email !== user.email) {
      const emailExists = UsersService.users.some((u) => u.email === updateUserDto.email);
      if (emailExists) {
        throw new ConflictException('the email is already in use');
      }
    }

    Object.assign(user, updateUserDto);
    return user;
  }

  remove(id: number) {
    const userIndex = UsersService.users.findIndex((u) => u.id === id);
    if (userIndex === -1) {
      throw new NotFoundException(`user with id ${id} not found`);
    }
    UsersService.users.splice(userIndex, 1);
    return { message: 'user removed successfully' };
  }

  enrollInCourse(userId: number, courseId: number) {
    const user = this.findOne(userId);
    
    const course = CoursesService.courses.find((c) => c.id === courseId);
    if (!course) {
      throw new NotFoundException(`course with id ${courseId} not found`);
    }

    if (user.courses.includes(courseId)) {
      throw new ConflictException('student is already enrolled in this course');
    }

    user.courses.push(courseId);
    course.students.push(userId);

    this.logger.log(`user ${user.firstName} enrolled in course ${courseId}`);
    return {
      message: `user ${user.firstName} enrolled in course ${course.name} successfully`,
      user,
    };
  }

  updateAvatar(userId: number, filename: string) {
    const user = this.findOne(userId); 

    user.avatar = filename; 

    return {
      message: 'Avatar uploaded and updated successfully',
      data: {
        userId: user.id,
        avatarName: filename,
        avatarUrl: `http://localhost:4000/users/avatars/${filename}`
      }
    };
  }
}