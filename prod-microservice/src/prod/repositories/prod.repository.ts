import { Injectable } from '@nestjs/common';

@Injectable()
export class ProdRepository {
  findAll() {
    return [
      {
        id: 1,
        name: 'Prod 1',
        price: 100,
      },
      {
        id: 2,
        name: 'Prod 2',
        price: 200,
      },
    ];
  }
}