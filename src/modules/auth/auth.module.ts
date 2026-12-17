import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AuthenticationModule } from '@nestjs/authentication';
import { AuthorizationModule } from '@nestjs/authorization';
import { UsersModule } from '../users/users.module.js';
import { AdminPolicy } from './admin.policy.js';
import { AuthController } from './auth.controller.js';
import { JwtAuth } from './jwt-auth.provider.js';

@Module({
  imports: [
    // Order matters: authentication sets the user that authorization checks.
    AuthenticationModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        accessToken: {
          key: configService.getOrThrow<string>('jwt.secret'),
          ttl: '1h',
        },
        refreshToken: false as const,
      }),
    }),
    AuthorizationModule.forRoot(),
    UsersModule,
  ],
  controllers: [AuthController],
  providers: [JwtAuth, AdminPolicy],
})
export class AuthModule {}
