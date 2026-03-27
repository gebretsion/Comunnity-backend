import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { Logger, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  const configService = app.get(ConfigService);
  const jwtSecret = configService.get<string>('JWT_SECRET');
  if (!jwtSecret) {
    console.error('FATAL ERROR: JWT_SECRET is not defined in the environment variables.');
    process.exit(1);
  }

  app.enableCors({
    origin: true, // allow all origins (dev mode)
    credentials: true,
  });

  // Enable global validation with strict settings (modern best practice)
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // strip properties not in DTO
    transform: true, // automatically transform payloads to DTO instances
  }));

  const logger = new Logger('RequestLogging');
  app.use((req, res, next) => {
    console.log(`🔔 Request received: ${req.method} ${req.url}`);
    logger.log(`🔔 Request received: ${req.method} ${req.url}`);
    if (req.body && Object.keys(req.body).length > 0) {
      console.log('📦 Request Body:', req.body);
      const bodyToLog = { ...req.body };
      if (bodyToLog.password) {
        bodyToLog.password = '[REDACTED]';
      }
      logger.verbose(`📦 Request Body: ${JSON.stringify(bodyToLog)}`);
    }
    next();
  });

  const port = process.env.PORT ?? 3000;
  await app.listen(port);

  console.log(`🚀 Community-Backend is running successfully on http://localhost:${port}`);
  new Logger('Bootstrap').log(`🚀 Community-Backend is running successfully on http://localhost:${port}`);
}
bootstrap();
