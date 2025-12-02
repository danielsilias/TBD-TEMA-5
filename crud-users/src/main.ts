import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ✅ Permitir CORS desde el frontend
  app.enableCors({
    origin: ['http://localhost:5173'], // puerto de tu frontend (Vite)
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  await app.listen(3000);
  console.log('🚀 API corriendo en http://localhost:3000');
}
bootstrap();
