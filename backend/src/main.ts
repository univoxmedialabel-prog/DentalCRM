import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS-ի թույլտվություն, որպեսզի Frontend-ը կարողանա դիմել
  app.enableCors();

  // Ասում ենք, որ Backend-ը պետք է աշխատի 3001 պորտի վրա
  await app.listen(3001);
}
bootstrap();

