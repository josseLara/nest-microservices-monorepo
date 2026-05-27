import { Module } from '@nestjs/common';
import { ProdService } from './services/prod.service';
import { ProdRepository } from './repositories/prod.repository';
import { ProdMicroserviceClient } from './clients/prod-microservice.client';

@Module({
  imports: [
    ProdMicroserviceClient,
  ],
  providers: [
    ProdService,
    ProdRepository,
  ],
  exports: [
    ProdService,
  ],
})
export class ProdCoreModule { }