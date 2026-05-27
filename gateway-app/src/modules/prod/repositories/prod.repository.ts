import {
  Injectable,
  Inject,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class ProdRepository {
  constructor(
    @Inject('PROD_SERVICE')
    private readonly client: ClientProxy,
  ) {}

  async findAll() {
    return await firstValueFrom(
      this.client.send('get_prods', {}),
    );
  }

  async findOne(id: number) {
    return await firstValueFrom(
      this.client.send('get_prod_by_id', { id }),
    );
  }

  async create(data: any) {
    return await firstValueFrom(
      this.client.send('create_prod', data),
    );
  }

  async healthCheck() {
    return await firstValueFrom(
      this.client.send('health_check', {}),
    );
  }
}