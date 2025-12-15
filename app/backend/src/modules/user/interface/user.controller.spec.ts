// 📁 Fichier : src/modules/user/interface/user.controller.spec.ts
// ⚠️ REMPLACEZ COMPLÈTEMENT votre fichier actuel par celui-ci
import { Test, TestingModule } from '@nestjs/testing';
import type { Request } from 'express';
import { UserController } from './user.controller';
import { UserService } from '../app/user.service';
import { User } from '../domain/user.entity';

type MockedFn<T extends (...args: any[]) => any> = jest.Mock<
  ReturnType<T>,
  Parameters<T>
>;

const createMockFn = <T extends (...args: any[]) => any>() =>
  jest.fn<ReturnType<T>, Parameters<T>>();

type UserServiceMock = {
  register: MockedFn<UserService['register']>;
  findByEmail: MockedFn<UserService['findByEmail']>;
  findById: MockedFn<UserService['findById']>;
  validateUser: MockedFn<UserService['validateUser']>;
  updateUser: MockedFn<UserService['updateUser']>;
  deleteUser: MockedFn<UserService['deleteUser']>;
  findAllUsers: MockedFn<UserService['findAllUsers']>;
  setEmailVerified: MockedFn<UserService['setEmailVerified']>;
  countUsers: MockedFn<UserService['countUsers']>;
};

const createUserServiceMock = (): UserServiceMock => ({
  register: createMockFn<UserService['register']>(),
  findByEmail: createMockFn<UserService['findByEmail']>(),
  findById: createMockFn<UserService['findById']>(),
  validateUser: createMockFn<UserService['validateUser']>(),
  updateUser: createMockFn<UserService['updateUser']>(),
  deleteUser: createMockFn<UserService['deleteUser']>(),
  findAllUsers: createMockFn<UserService['findAllUsers']>(),
  setEmailVerified: createMockFn<UserService['setEmailVerified']>(),
  countUsers: createMockFn<UserService['countUsers']>(),
});

const createRequest = (user?: { id: string; email: string; role?: string }) =>
  ({ user }) as Request;

describe('UserController', () => {
  let controller: UserController;
  let mockUserService: UserServiceMock;

  beforeEach(async () => {
    mockUserService = createUserServiceMock();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserController],
      providers: [
        {
          provide: UserService,
          useValue: mockUserService,
        },
      ],
    }).compile();

    controller = module.get<UserController>(UserController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findOne', () => {
    it('returns user when requester matches email', async () => {
      const email = 'test@example.com';
      const user = new User('uuid', email, null, null, 'BENEFICIARY', true);
      mockUserService.findByEmail.mockResolvedValue(user);

      const result = await controller.findOne(
        email,
        createRequest({ id: 'uuid', email }),
      );

      expect(result).toEqual({ id: user.id, email: user.email });
    });

    it('returns message when user missing', async () => {
      mockUserService.findByEmail.mockResolvedValue(null);
      const result = await controller.findOne(
        'missing@example.com',
        createRequest({ id: 'uuid', email: 'other@example.com' }),
      );
      expect(result).toEqual({ message: 'User not found' });
    });
  });

  describe('findById', () => {
    it('returns user json when requester matches id', async () => {
      const user = new User('uuid', 'test@example.com');
      mockUserService.findById.mockResolvedValue(user);

      const result = await controller.findById(
        'uuid',
        createRequest({ id: 'uuid', email: user.email }),
      );

      expect(result).toEqual(user.toJSON());
    });
  });

  describe('findAll', () => {
    it('maps users to JSON payload', async () => {
      const users = [
        new User('uuid-1', 'u1@example.com'),
        new User('uuid-2', 'u2@example.com'),
      ];
      mockUserService.findAllUsers.mockResolvedValue(users);

      const result = await controller.findAll();

      expect(result).toEqual(users.map((u) => u.toJSON()));
    });
  });

  describe('update', () => {
    it('delegates to service and returns json', async () => {
      const user = new User('uuid', 'test@example.com');
      mockUserService.updateUser.mockResolvedValue(user);

      const result = await controller.update(
        'uuid',
        { email: 'test@example.com' },
        createRequest({ id: 'uuid', email: 'test@example.com' }),
      );

      expect(mockUserService.updateUser).toHaveBeenCalledWith('uuid', {
        email: 'test@example.com',
      });
      expect(result).toEqual(user.toJSON());
    });
  });

  describe('delete', () => {
    it('calls service delete and returns message', async () => {
      await controller.delete('uuid');
      expect(mockUserService.deleteUser).toHaveBeenCalledWith('uuid');
    });
  });

  describe('getUserCount', () => {
    it('returns total users payload', async () => {
      mockUserService.countUsers.mockResolvedValue(5);
      const result = await controller.getUserCount();
      expect(result).toEqual({ totalUsers: 5 });
    });
  });
});
