import { Module } from '@nestjs/common';
import { ProdV1Controller } from './prod-v1.controller';
import { ProdCoreModule } from '../prod-core.module';

@Module({
  imports: [ProdCoreModule],
  controllers: [ProdV1Controller],
})
export class ProdV1Module {}