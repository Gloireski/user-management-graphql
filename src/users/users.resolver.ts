import { Resolver, Query, Mutation, Args, Int, Subscription } from '@nestjs/graphql';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';
import { CreateUserInput } from './dto/create-user.input';
import { UpdateUserInput } from './dto/update-user.input';
import { PubSub } from 'graphql-subscriptions';
import { Logger } from '@nestjs/common';

const pubsub = new PubSub();

@Resolver(() => User)
export class UsersResolver {
  private readonly logger = new Logger(UsersResolver.name);
  constructor(private readonly usersService: UsersService) {}

  @Mutation(() => User)
  createUser(@Args('createUserInput') createUserInput: CreateUserInput) {
    const newUser = this.usersService.create(createUserInput);
    pubsub.publish('userCreated', { userCreated: newUser});
    return newUser
  }

  @Query(() => [User], { name: 'users' })
  findAll() {
    return this.usersService.findAll();
  }

  @Query(() => User, { name: 'user' })
  findOne(@Args('id', { type: () => Int }) id: number) {
    this.logger.debug(`Fetching user with id: ${id}`);
    const user = this.usersService.findOne(id);
    if (!user) {
      this.logger.warn(`User with id ${id} not found`);
      throw new Error(`User with id ${id} not found`);
    }
    this.logger.log(
    `User fetched successfully: ${JSON.stringify(user)}`);
    return user;
  }

  @Mutation(() => User)
  updateUser(@Args('updateUserInput') updateUserInput: UpdateUserInput) {
    const updatedUser = this.usersService.update(updateUserInput.id, updateUserInput);
    pubsub.publish('userUpdated', { userUpdated: updatedUser });
    // return this.usersService.update(updateUserInput.id,
    //   updateUserInput
    // );
    return updatedUser;
  }

  @Mutation(() => User)
  removeUser(@Args('id', { type: () => Int }) id: number) {
    return this.usersService.remove(id);
  }

  //subscriptionss
  @Subscription(() => User, {
    name: 'userCreated',
  })
  userCreated() {
    return pubsub.asyncIterableIterator('userCreated');
  }

  @Subscription(() => User, {
    name: 'userUpdated',
  })
  userUpdated() {
    return pubsub.asyncIterableIterator('userUpdated');
  }
}
