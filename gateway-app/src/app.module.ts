import { Module } from '@nestjs/common';
import { ProdV1Module } from './modules/prod/v1/prod-v1.module';
import { ProdV2Module } from './modules/prod/v2/prod-v2.module';
import { UsersV1Module } from './modules/user/v1/users-v1.module';
import { UsersV2Module } from './modules/user/v2/users-v2.module';
import { EmailWorker } from './worker/email-worker-app';

@Module({
  imports: [
    // V1 Modules
    UsersV1Module,
    ProdV1Module,

    // V2 Modules
    UsersV2Module,
    ProdV2Module
 ],
  providers: [EmailWorker],
})
export class AppModule {}
