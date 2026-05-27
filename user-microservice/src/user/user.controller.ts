import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { UserService } from './services/user.service';

@Controller()
export class UserController {
  constructor(
    private readonly userService: UserService,
  ) { }

  @MessagePattern('get_users')
  getUsers() {
    return this.userService.getUsers();
  }

  @MessagePattern('get_user_by_id')
  getUserById(@Payload() data: { id: number }) {
    return this.userService.getUserById(data.id);
  }

  @MessagePattern('create_user')
  createUser(@Payload() userData: { name: string; email: string }) {
    return this.userService.createUser(userData);
  }

  @MessagePattern('health_check')
  healthCheck() {
    return this.userService.getHealthStatus();
  }
}