import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const ctx = context.switchToHttp();
    const req = ctx.getRequest();

    const authHeader = req.headers.authorization;
    if (!authHeader) {
      throw new UnauthorizedException('Authorization token is missing');
    }

    if (!req['user']) {
      req['user'] = { name: 'ITI', Track: 'OS', Intake: 46, role: req.headers['role'] || 'User' };
    }

    return true;
  }
}