import { ClientsModule, Transport } from '@nestjs/microservices';

export const UsersMicroserviceClient = ClientsModule.register([
  {
    name: 'USER_SERVICE',
    transport: Transport.TCP,
    options: {
      host: 'localhost',
      port: 3001,
    },
  },
]);