import { Module } from '@nestjs/common';
import { UsersMicroserviceClient } from './clients/users-microservice.client';
import { UsersService } from './services/users.service';
import { UsersRepository } from './repositories/user.repository';
import { SnsService } from './services/sns.service';

@Module({
  imports: [
    UsersMicroserviceClient,
  ],
  providers: [
    SnsService,
    UsersService,
    UsersRepository,
  ],
  exports: [
    UsersService,
  ],
})
export class UsersCoreModule {}