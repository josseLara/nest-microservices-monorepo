import {
  Injectable,
  Inject,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class UsersRepository {
  constructor(
    @Inject('USER_SERVICE')
    private readonly client: ClientProxy,
  ) {}

  async findAll() {
    return await firstValueFrom(
      this.client.send('get_users', {}),
    );
  }

  async findOne(id: number) {
    return await firstValueFrom(
      this.client.send('get_user_by_id', { id }),
    );
  }

  async create(data: any) {
    return await firstValueFrom(
      this.client.send('create_user', data),
    );
  }

  async healthCheck() {
    return await firstValueFrom(
      this.client.send('health_check', {}),
    );
  }
}