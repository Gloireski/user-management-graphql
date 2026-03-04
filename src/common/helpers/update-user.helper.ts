// common/helpers/update-user.helper.ts

export const UPDATE_USER_OPERATION_NAME = 'UpdateUser';

export const UPDATE_USER_MUTATION = `mutation
    UpdateUser($updateUserInput: UpdateUserInput!) {
        updateUser(updateUserInput: $updateUserInput) {
            id
            email
            name
    }
}`;
