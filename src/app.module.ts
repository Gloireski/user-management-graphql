import { MiddlewareConsumer, Module } from '@nestjs/common';
// import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GraphQLModule } from '@nestjs/graphql';
import {
  ApolloDriver,
  ApolloDriverConfig 
} from '@nestjs/apollo';
import { join } from 'path/win32';
import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default';
import { AppResolver } from './app.resolver';
import { UsersModule } from './users/users.module';
import { LoggingMiddleware } from './common/middlewares/logging.middleware';
import { fieldLoggingPlugin } from './common/plugins/field.logging';
import { queryTracingPlugin } from './common/plugins/query.tracing.plugin';
import { WinstonModule } from 'nest-winston';
import * as winston from 'winston';
import { LoggingModule } from './common/logging/logging.module';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(),
        'src/schema.gql'),
      playground: false,
      formatError: (err) => {
        return {
          message: err.message,
          code:
            err.extensions?.code || 'INTERNAL_SERVER_ERROR',
          stack:
            process.env.NODE_ENV === 'development'
              ? err.extensions?.stacktrace
              : null,
        };
      },
      plugins: [
        ApolloServerPluginLandingPageLocalDefault(),
        fieldLoggingPlugin,
        queryTracingPlugin,
      ],
      subscriptions: {
        'graphql-ws': true,
      }
    }),
    UsersModule,
    LoggingModule
  ],
  controllers: [],
  providers: [AppService, AppResolver],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer){
    consumer
    .apply(LoggingMiddleware)
    .forRoutes('graphql')
  }
}
