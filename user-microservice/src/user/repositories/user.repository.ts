import { Injectable } from '@nestjs/common';

@Injectable()
export class UserRepository {
  constructor() {}

  findAll() {
    return  [
      { id: 1, name: 'Juan Pérez', email: 'juan@example.com' },
      { id: 2, name: 'María García', email: 'maria@example.com' },
    ]
  }

  findById(id: number) {
    return { id: id, name: 'Usuario encontrado', email: `user${id}@example.com` };
  }

  create(userData: { name: string; email: string }) {
    return {
      id: Math.floor(Math.random() * 1000),
      ...userData,
    };
  }

  getHealthStatus() {
    return { status: 'ok', service: 'user-microservice', timestamp: new Date() };
  }
}