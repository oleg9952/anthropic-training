import { Injectable } from '@nestjs/common';
import { Tool } from '@rekog/mcp-nest';
import z from 'zod';
import { User } from './user.interface';
import { UsersService } from './users.service';

@Injectable()
export class UsersTool {
  constructor(private usersService: UsersService) {}

  @Tool({
    name: 'list-users',
    description: 'Lists all users',
    parameters: z.object({}),
  })
  listUsers() {
    const users = this.usersService.findAll();

    return {
      contents: [
        {
          type: 'text',
          text: JSON.stringify(users),
        },
      ],
    };
  }

  @Tool({
    name: 'find-users-by-age-range',
    description: 'Finds users within an optional min/max age range',
    parameters: z.object({
      minAge: z.number().optional(),
      maxAge: z.number().optional(),
    }),
  })
  findUsersByAgeRange(payload: { minAge?: number; maxAge?: number }) {
    const users = this.usersService.findByAgeRange(
      payload.minAge,
      payload.maxAge,
    );

    return {
      contents: [
        {
          type: 'text',
          text: JSON.stringify(users),
        },
      ],
    };
  }

  @Tool({
    name: 'create-user',
    description: 'Creates a new user',
    parameters: z.object({
      name: z.string().default('Missing Name'),
      age: z.number().default(0),
      email: z.email(),
    }),
  })
  createUser(newUserData: Omit<User, 'id'>) {
    const createdUser = this.usersService.create(newUserData);

    return {
      contents: [
        {
          type: 'text',
          text: `User with the name ${createdUser.name} has been created`,
        },
      ],
    };
  }

  @Tool({
    name: 'update-user',
    description: 'Updates a user by "id" with new data',
    parameters: z.object({
      id: z.number(),
      name: z.string().optional(),
      age: z.number().optional(),
      email: z.email().optional(),
    }),
  })
  updateUser(payload: { id: number } & Partial<Omit<User, 'id'>>) {
    const { id, ...changes } = payload;
    const updatedUser = this.usersService.update(id, changes);

    if (!updatedUser) {
      return {
        contents: [
          {
            type: 'text',
            text: `User with id ${id} not found`,
          },
        ],
      };
    }

    return {
      contents: [
        {
          type: 'text',
          text: `User with id ${id} has been updated: ${JSON.stringify(updatedUser)}`,
        },
      ],
    };
  }

  @Tool({
    name: 'delete-user',
    description: 'Deletes user by "id"',
    parameters: z.object({
      id: z.number(),
    }),
  })
  deleteUser(payload: Pick<User, 'id'>) {
    const deletedUser = this.usersService.remove(payload.id);

    return {
      contents: [
        {
          type: 'text',
          text: JSON.stringify(deletedUser),
        },
      ],
    };
  }
}
