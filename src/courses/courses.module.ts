import { Module } from '@nestjs/common';
import { CoursesService } from './courses.service';
import { CoursesController } from './courses.controller';

@Module({
  controllers: [CoursesController],
  providers: [
    {
      provide: 'ACADEMY_CONFIG',
      useValue: {
        appName: 'NestJS Academy',
        appVersion: '1.0.0',
      },
    },
    {
      provide: CoursesService,
      useFactory: (config: any) => {
        const service = new CoursesService(config);
        return service;
      },
      inject: ['ACADEMY_CONFIG'], 
    },
  ],
  exports: [CoursesService, 'ACADEMY_CONFIG'], 
})
export class CoursesModule {}