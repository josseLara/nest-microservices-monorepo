import { Controller } from '@nestjs/common';

import {
  MessagePattern,
} from '@nestjs/microservices';

import { ProdService } from './services/prod.service';

@Controller()
export class ProdController {
  constructor(
    private readonly prodService: ProdService,
  ) {}

  @MessagePattern('get_prods')
  getProd() {
    return this.prodService.getProducts();
  }
}