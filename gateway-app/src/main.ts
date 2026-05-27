import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { VersioningType } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Para usar versionado por URI, se configura el prefijo de la versión en el controlador
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '2',
  });
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
