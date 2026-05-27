import { Injectable } from '@nestjs/common';

import {
  ReceiveMessageCommand,
} from '@aws-sdk/client-sqs';

import { sqsClient } from '../../../infrastructure/aws/sqs.client';

@Injectable()
export class EmailConsumer {

  async pollMessages() {

    const response = await sqsClient.send(
      new ReceiveMessageCommand({
        QueueUrl:
          'http://localhost:4566/000000000000/email-queue',
      }),
    );

    console.log('response', response.Messages);
  }
}