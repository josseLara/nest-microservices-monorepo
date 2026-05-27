import { Module } from '@nestjs/common';
import { UsersV2Controller } from './users-v2.controller';
import { UsersCoreModule } from '../user-core.module';

@Module({
  imports: [
    UsersCoreModule,
  ],
  controllers: [
    UsersV2Controller,
  ],
})
export class UsersV2Module {}