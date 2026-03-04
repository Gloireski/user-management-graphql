import { ApolloServerPlugin } from '@apollo/server';

export const fieldLoggingPlugin: ApolloServerPlugin = {
  async requestDidStart() {
    return {
      async executionDidStart() {
        return {
          willResolveField({ info }) {
            const start = Date.now();

            return () => {
              const duration = Date.now() - start;
              console.log(
                `Resolved ${info.parentType.name}.${info.fieldName} in ${duration}ms`
              );
            };
          },
        };
      },
    };
  },
};