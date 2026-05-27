import { Module } from '@nestjs/common';
import { ProdModule } from './prod/prod.module';

@Module({
  imports: [
    ProdModule,
  ],
})
export class AppModule {}