import { IsNotEmpty, IsString } from 'class-validator';

export class CreateCourseDto {
  @IsNotEmpty({ message: 'course name is required' })
  @IsString({ message: 'course name must be a string' })
  name: string;

  @IsNotEmpty({ message: 'course grade is required' })
  @IsString({ message: 'course grade must be a string' })
  grade: string;
}