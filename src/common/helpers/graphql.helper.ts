export const GRAPHQL_ENDPOINT = '/graphql';
export const HELL0_WORLD = 'Hello World!';

export const GET_HELLO_OPERATION_NAME = 'Query';

export const GET_HELLO = `query Query {
    getHello
}`;

export const GET_USER_OPERATION_NAME = 'GetUser';

export const GET_USER =  `query 
    GetUser($id: Int!) {
        user(id: $id) {
            id
            name
            email
        }
    }
 `