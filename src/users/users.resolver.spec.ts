// users.resolver.spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { UsersResolver } from './users.resolver';
import { UsersService } from './users.service';
import { CreateUserInput } from './dto/create-user.input';

const mockUsersData = [
  {
    id: 1,
    name: 'Tshimanga Mukendi',
    email: 'tshim@myapp.com',
  },
  {
    id: 2,
    name: 'Kasereka Akim',
    email: 'kase@myapp.com',
  },
  // v2 mocks
  {
    id: 3,
    name: 'Ushindi Joseph',
    email: 'ushindi@myapp.com',
  },
  {
    id: 4,
    name: 'Kabeya Jean',
    email: 'kabeya@myapp.com',
  },
]

describe('UsersResolver', () => {
  let resolver: UsersResolver;
  let mockUsersService: Partial<UsersService>;

  beforeEach(async () => {
    mockUsersService = {
      create: jest.fn((dto: CreateUserInput) => ({
        id: Date.now(), ...dto
      })),
      findAll: jest.fn(() => mockUsersData),
      //  other methods
    }

    const module: TestingModule = await Test.createTestingModule({
      providers: [UsersResolver, 
        {
          provide: UsersService,
          useValue: mockUsersService,
        }
      ],
    }).compile();

    resolver = module.get<UsersResolver>(UsersResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });

  it('should create a user input', async () => {
    const dto: CreateUserInput = {
      name: 'Test User',
      email: 'test@test.com',
    }
    expect(resolver.createUser(dto)).toEqual({
      id: expect.any(Number), ...dto
    });
    expect(mockUsersService.create).toHaveBeenCalledWith(dto);
  })

  it('should return an array of users', async () => {
    const users = await resolver.findAll();
    expect(users).toBeInstanceOf(Array);
    expect(users).toHaveLength(mockUsersData.length);
  })
});
