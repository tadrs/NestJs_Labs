import { CanActivate, ExecutionContext, Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RoleGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const reqHandler = context.getHandler();
    const reqClass = context.getClass();
    const req = context.switchToHttp().getRequest();

    const requiredRoles = this.reflector.getAllAndOverride<string[]>('ROLES', [
      reqHandler,
      reqClass,
    ]);

    if (!requiredRoles) {
      return true;
    }

    const userRole = req.headers['role'] || (req['user'] && req['user'].role);

    if (!userRole || !requiredRoles.includes(userRole)) {
      throw new HttpException(
        'Access denied: Insufficient permissions for this resource', 
        HttpStatus.FORBIDDEN
      );
    }

    return true;
  }
}