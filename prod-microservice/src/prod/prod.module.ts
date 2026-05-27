import { Module } from '@nestjs/common';
import { ProdController } from './prod.controller';
import { ProdService } from './services/prod.service';
import { ProdRepository } from './repositories/prod.repository';

@Module({
  controllers: [
    ProdController,
  ],
  providers: [
    ProdService,
    ProdRepository,
  ],
})
export class ProdModule {}