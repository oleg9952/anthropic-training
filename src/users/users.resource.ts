import { Injectable } from '@nestjs/common';
import { Resource } from '@rekog/mcp-nest';
import { UsersService } from './users.service';

@Injectable()
export class UsersResource {
  constructor(private usersService: UsersService) {}

  @Resource({
    uri: 'mcp://users/{id}',
    name: 'user',
    description: 'Retrieves a single user by ID',
    mimeType: 'text/plain',
  })
  getUser({ id, uri }: { id: string; uri: string }) {
    const user = this.usersService.findOne(+id);

    return {
      contents: [
        { uri, text: JSON.stringify(user), mineType: 'application/json' },
      ],
    };
  }
}
