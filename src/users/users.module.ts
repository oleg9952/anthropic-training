import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { UsersTool } from './users.tool';
import { UsersResource } from './users.resource';
import { McpModule } from '@rekog/mcp-nest';

@Module({
  imports: [
    DatabaseModule,
    McpModule.forRoot({ name: 'users-server', version: '1.0.0' }),
  ],
  controllers: [UsersController],
  providers: [UsersService, UsersTool, UsersResource],
})
export class UsersModule {}
