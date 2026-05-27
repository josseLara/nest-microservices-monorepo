import {
  Injectable,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { UsersRepository } from '../repositories/user.repository';
import { SnsService } from './sns.service';


@Injectable()
export class UsersService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly snsService: SnsService,
  ) { }

  async findAll() {
    try {
      return await this.usersRepository.findAll();
    } catch (error) {
      throw new HttpException(
        'Error al obtener usuarios',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async findOne(id: string) {
    try {
      return await this.usersRepository.findOne(
        parseInt(id),
      );
    } catch (error) {
      throw new HttpException(
        'Usuario no encontrado',
        HttpStatus.NOT_FOUND,
      );
    }
  }

  async create(data: any) {

    const user = {
      id: 1,
      ...data,
    };

    // publish event
    await this.snsService.publishUserCreated(
      user,
    );

    return user;
  }

  async healthCheck() {
    try {
      return await this.usersRepository.healthCheck();
    } catch (error) {
      throw new HttpException(
        'Microservicio no disponible',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
  }
}