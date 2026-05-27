import { Injectable } from '@nestjs/common';
import {
  PublishCommand,
} from '@aws-sdk/client-sns';
import { snsClient } from '../../../infrastructure/aws/sns.client';

@Injectable()
export class SnsService {

  async publishUserCreated(data: any) {

    const command = new PublishCommand({
      TopicArn:
        'arn:aws:sns:us-east-1:000000000000:user-created',

      Message: JSON.stringify({
        event: 'user.created',
        data,
      }),
    });

    return await snsClient.send(command);
  }
}