//app/app.resolver.ts
import { UseFilters } from '@nestjs/common';
import { Query, Resolver } from '@nestjs/graphql';
import { AppService } from 'src/app.service';
import { GraphQLExceptionFilter } from './common/filters/graphql.exception.filter';

// @UseFilters(GraphQLExceptionFilter)
@Resolver()
export class AppResolver {
    constructor(
        private readonly appService: AppService
    ) {}

    @Query(() => String)
    getHello(): string {
        return this.appService.getHello();
    }
}