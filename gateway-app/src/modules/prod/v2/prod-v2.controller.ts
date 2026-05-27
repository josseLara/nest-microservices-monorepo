import { Controller, Get } from '@nestjs/common';
import { ProdService } from '../services/prod.service';

@Controller({
  path: 'prod',
  version: '2',
})
export class ProdV2Controller {
  constructor(
    private readonly prodService: ProdService,
  ) {}

  @Get()
  async findAll() {
    const products =  await this.prodService.findAll();

    return products.map(product => ({
      productId: product.id,
      productName: product.name,
      amount: product.price,
      version: 'v2',
    }));
  }
}