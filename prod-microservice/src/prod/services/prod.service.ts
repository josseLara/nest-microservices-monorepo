import { Injectable } from '@nestjs/common';
import { ProdRepository } from '../repositories/prod.repository';

@Injectable()
export class ProdService {
  constructor(
    private readonly prodRepository: ProdRepository,
  ) {}

  getProducts() {
    return this.prodRepository.findAll();
  }
}