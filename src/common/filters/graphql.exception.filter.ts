import {
    ExceptionFilter,
    Catch,
    ArgumentsHost,
    Logger
} from '@nestjs/common';
import { GqlArgumentsHost } from '@nestjs/graphql';
import { GraphQLError } from 'graphql';

@Catch(GraphQLError)
export class GraphQLExceptionFilter implements ExceptionFilter {
    private readonly logger =
    new Logger(GraphQLExceptionFilter.name);

    catch(exception: GraphQLError, host: ArgumentsHost) {
        const gqlHost = GqlArgumentsHost.create(host);
        this.logger.error(
            `Error in GraphQL resolver: ${exception.message}`,
            exception.stack
        );
        return exception;
    }
}