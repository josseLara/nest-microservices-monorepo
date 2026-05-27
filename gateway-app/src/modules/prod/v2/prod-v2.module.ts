import { Module } from '@nestjs/common';
import { ProdV2Controller } from './prod-v2.controller';
import { ProdCoreModule } from '../prod-core.module';

@Module({
  imports: [ProdCoreModule],
  controllers: [ProdV2Controller],
})
export class ProdV2Module {}