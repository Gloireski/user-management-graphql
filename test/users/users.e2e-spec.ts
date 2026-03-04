// test/users/users.e2e-spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../../src/app.module';
import {
    GET_USER,
    GET_USER_OPERATION_NAME,
    GRAPHQL_ENDPOINT
} from '../../src/common/helpers/graphql.helper';
import {
    CREATE_USER_MUTATION,
    CREATE_USER_OPERATION_NAME,
    generateCreateUserVariables,
} from '../../src/common/helpers/create-user.helper';

import {
    User
} from '../../src/users/entities/user.entity';
import { UPDATE_USER_MUTATION, UPDATE_USER_OPERATION_NAME } from 'src/common/helpers/update-user.helper';
import { after } from 'node:test';
import { UpdateUserInput } from 'src/users/dto/update-user.input';

jest.setTimeout(70000);

describe('User resolver (e2e)', () => {
    let app: INestApplication;
    let user: User;
    let createUserInput
    let createdUserId: number;
    
    beforeAll(async () => {
        const moduleFixture: TestingModule = await Test
        .createTestingModule({
        imports: [AppModule],
        }).compile();

        app = moduleFixture.createNestApplication();
        await app.init();

    });

    beforeEach(async() => {
        // créer un user pour les tests update
        createUserInput =
        generateCreateUserVariables().createUserInput;

        console.log(createUserInput)

        // const createResponse = request(app.getHttpServer())
        // .post(GRAPHQL_ENDPOINT)
        // .send({
        //     operationName: CREATE_USER_OPERATION_NAME,
        //     query: CREATE_USER_MUTATION,
        //     variables: { createUserInput },
        // })
        // .expect(200)
      
    })

    // afterEach(async () => {
    //     await app.close();
    // });

    it('Should create an user with user mutation', () => {
        createUserInput =
        generateCreateUserVariables().createUserInput;
        
        return request(app.getHttpServer())
        .post(GRAPHQL_ENDPOINT)
        .send({
            operationName: CREATE_USER_OPERATION_NAME,
            query: CREATE_USER_MUTATION,
            variables: { createUserInput },
        })
        .expect(200)
        .expect((res) => {
            expect(res.body.data.createUser).toBeDefined();
            user = res.body.data.createUser;
            expect(user.id).toBeDefined();
            expect(user.name).toBe(createUserInput.name);
            expect(user.email).toBe(createUserInput.email);
            createdUserId = user.id;
            // console.log(createdUserId)
        });
    });

    it('should update user with mutation', () => {
        const updateUserInput = {
            id: createdUserId,
            name: "Fixed updated name"
        }
        return request(app.getHttpServer())
        .post(GRAPHQL_ENDPOINT)
        .send({
            operationName: UPDATE_USER_OPERATION_NAME,
            query: UPDATE_USER_MUTATION,
            variables: { updateUserInput } 
        })
        // .expect(201)
        .expect((res) => {
           
            expect(res.body.data.updateUser.name).toBe('Fixed updated name');
        })
    })

    it('should get user with query', () => {
    return request(app.getHttpServer())
        .post(GRAPHQL_ENDPOINT)
        .send({
        operationName: GET_USER_OPERATION_NAME,
        query:GET_USER,
        variables: { id: createdUserId }
        })
        .expect(200)
        .expect((res) => {
            // console.log(res.body)
            expect(res.body.data.user).toBeDefined();
            expect(res.body.data.user.name).toBe("Fixed updated name");
        });
    });

    it('should remove a user with mutation', () => {
        return request(app.getHttpServer())
        .post(GRAPHQL_ENDPOINT)
        .send({
            operationName: 'removeUser',
            query: `mutation
            removeUser($id: Int!) {
                removeUser(id: $id) {
                    id, name, email
                }
            }
            `,
            variables: { id: createdUserId }
        })
        .expect((res) => {
            console.log(res.body)
        })
    })

    afterAll(async() => {
        await app.close();
    })
});