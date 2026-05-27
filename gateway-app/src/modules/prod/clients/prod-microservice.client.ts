import { ClientsModule, Transport } from '@nestjs/microservices';

export const ProdMicroserviceClient = ClientsModule.register([
  {
    name: 'PROD_SERVICE',
    transport: Transport.TCP,
    options: {
      host: 'localhost',
      port: 3002,
    },
  },
]);