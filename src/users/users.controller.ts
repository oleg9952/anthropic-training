import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { UsersService } from './users.service';
import type { User } from './user.interface';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  findAll(
    @Query('minAge') minAge?: string,
    @Query('maxAge') maxAge?: string,
  ): User[] {
    if (minAge === undefined && maxAge === undefined) {
      return this.usersService.findAll();
    }
    return this.usersService.findByAgeRange(
      minAge !== undefined ? Number(minAge) : undefined,
      maxAge !== undefined ? Number(maxAge) : undefined,
    );
  }

  @Get(':id')
  findOne(@Param('id') id: string): User | undefined {
    return this.usersService.findOne(Number(id));
  }

  @Post()
  create(@Body() body: Omit<User, 'id'>): User {
    return this.usersService.create(body);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() body: Partial<User>,
  ): User | undefined {
    return this.usersService.update(Number(id), body);
  }

  @Delete(':id')
  remove(@Param('id') id: string): void {
    this.usersService.remove(Number(id));
  }
}
