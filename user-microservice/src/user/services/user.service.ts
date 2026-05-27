import { Injectable } from '@nestjs/common';
import { UserRepository } from '../repositories/user.repository';

@Injectable()
export class UserService {
    constructor(
        private readonly userRepository: UserRepository,
    ) { }

    getUsers() {
        return this.userRepository.findAll();
    }
    getUserById(id: number) {
        return this.userRepository.findById(id);
    }
    createUser(userData: { name: string; email: string }) {
        return this.userRepository.create(userData);
    }
    getHealthStatus() {
        return this.userRepository.getHealthStatus();
    }

}