import {
  Controller,
  Get,
  Post,
  Body,
  Param,
} from '@nestjs/common';
import { UsersService } from '../services/users.service';

@Controller({
  path: 'users',
  version: '2',
})
export class UsersV2Controller {
  constructor(
    private readonly usersService: UsersService,
  ) {}

  @Get()
  getUsers() {
    return this.usersService.findAll();
  }

  @Get(':id')
  getUserById(
    @Param('id') id: string,
  ) {
    return this.usersService.findOne(id);
  }

  @Post()
  createUser(
    @Body()
    createUserDto: {
      name: string;
      email: string;
    },
  ) {
    return this.usersService.create(
      createUserDto,
    );
  }

  @Get('health/check')
  healthCheck() {
    return this.usersService.healthCheck();
  }
}