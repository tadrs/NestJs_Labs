import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const ctx = context.switchToHttp();
    const response = ctx.getResponse();
    const now = Date.now();
    const executionTime = new Date().toISOString();

    return next.handle().pipe(
      map((data) => {
        return {
          message: data?.message || 'Operation accomplished successfully',
          responseCode: response.statusCode,
          timeExcution: executionTime,
          duration: `${Date.now() - now}ms`,
          data: data?.data !== undefined ? data.data : data,
        };
      }),
      catchError((err) => {
        const status = err instanceof HttpException ? err.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
        const errorResponse = err instanceof HttpException ? err.getResponse() : err.message;
        
        const formattedError = {
          error: typeof errorResponse === 'object' ? (errorResponse as any).message || errorResponse : errorResponse,
          errorCode: status,
          timeExcution: executionTime,
          Errorstack: process.env.NODE_ENV !== 'production' ? err.stack : 'Hidden in production',
        };

        return throwError(() => new HttpException(formattedError, status));
      }),
    );
  }
}