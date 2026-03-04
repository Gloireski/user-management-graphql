import { ApolloServerPlugin } from '@apollo/server';

export const queryTracingPlugin: ApolloServerPlugin = {
  async requestDidStart() {
    console.log('🚀 Query started');

    const start = Date.now();

    return {
      async willSendResponse() {
        const duration = Date.now() - start;
        console.log(`✅ Query finished in ${duration}ms`);
      },
    };
  },
};