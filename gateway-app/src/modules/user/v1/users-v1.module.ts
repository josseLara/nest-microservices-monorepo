import { Module } from '@nestjs/common';
import { UsersV1Controller } from './users-v1.controller';
import { UsersCoreModule } from '../user-core.module';

@Module({
  imports: [
    UsersCoreModule,
  ],
  controllers: [
    UsersV1Controller,
  ],
})
export class UsersV1Module {}