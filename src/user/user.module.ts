// src/user/user.module.ts
import { Module } from '@nestjs/common';
import { MulterModule } from '@nestjs/platform-express'; // استيراد موديول Multer المدمج لرفع الملفات
import { UsersController } from './user.controller';
import { UsersService } from './user.service';
import { CoursesModule } from '../courses/courses.module';

class MyLogger {
  log(msg: string) {
    console.log(`[ACADEMY LOGGER]: ${msg}`);
  }
}

@Module({
  imports: [
    CoursesModule,
    // تسجيل الـ MulterModule وضبط مجلد الحفظ الافتراضي لرفع الصور (المطلوب 12)
    MulterModule.register({
      dest: './uploads/avatars',
    }),
  ], 
  controllers: [UsersController],
  providers: [
    UsersService,
    {
      provide: 'APP_LOGGER',
      useClass: MyLogger, 
    },
  ],
})
export class UsersModule {}