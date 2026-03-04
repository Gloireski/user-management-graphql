import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { LoggingMiddleware } from './common/middlewares/logging.middleware';
import { GraphQLExceptionFilter } from './common/filters/graphql.exception.filter';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: ['log', 'warn', 'debug'], // Selecting specific
                                      // log levels
  });
  
  // app.use(new LoggingMiddleware().use);
  app.useGlobalFilters(new GraphQLExceptionFilter())
  app.useLogger(app.get(WINSTON_MODULE_PROVIDER));

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
