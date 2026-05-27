import { SNSClient } from '@aws-sdk/client-sns';

export const snsClient = new SNSClient({
  region: process.env.AWS_REGION,

  credentials: {
    accessKeyId: 'test',
    secretAccessKey: 'test',
  },

  endpoint: 'http://localhost:4566',
});