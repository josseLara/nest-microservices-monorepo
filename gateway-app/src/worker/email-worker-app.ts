import { Injectable, OnModuleInit } from '@nestjs/common';
import { ReceiveMessageCommand, DeleteMessageCommand } from '@aws-sdk/client-sqs';
import { sqsClient } from 'src/infrastructure/aws/sqs.client';

@Injectable()
export class EmailWorker implements OnModuleInit {

  private readonly queueUrl =
    'http://localhost:4566/000000000000/email-queue';

  async onModuleInit() {
    this.start();
  }

  async start() {
    console.log('👷 Worker iniciado');

    while (true) {
      const messages = await this.pollSQS();

      if (messages?.length) {
        for (const msg of messages) {
          await this.handle(msg);
        }
      }

      await new Promise(r => setTimeout(r, 3000));
    }
  }

  async pollSQS() {
    const response = await sqsClient.send(
      new ReceiveMessageCommand({
        QueueUrl: this.queueUrl,
        MaxNumberOfMessages: 10,
        WaitTimeSeconds: 10,
      }),
    );

    return response.Messages ?? [];
  }

  async handle(msg: any) {
    try {
      const body = JSON.parse(msg.Body);
      const event = JSON.parse(body.Message);

      console.log('📩 EVENT:', event);

      await sqsClient.send(
        new DeleteMessageCommand({
          QueueUrl: this.queueUrl,
          ReceiptHandle: msg.ReceiptHandle,
        }),
      );

    } catch (error) {
      console.error('❌ Error procesando mensaje:', error);
    }
  }
}