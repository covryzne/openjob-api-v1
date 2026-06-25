import amqplib from 'amqplib';

const QUEUE_NAME = 'application_notifications';

let connection = null;
let channel = null;

const connect = async () => {
  if (channel) return channel;

  connection = await amqplib.connect({
    hostname: process.env.RABBITMQ_HOST,
    port: process.env.RABBITMQ_PORT,
    username: process.env.RABBITMQ_USER,
    password: process.env.RABBITMQ_PASSWORD,
  });

  channel = await connection.createChannel();
  await channel.assertQueue(QUEUE_NAME, { durable: true });

  console.log('RabbitMQ publisher connected');
  return channel;
};

const publishMessage = async (payload) => {
  const ch = await connect();
  ch.sendToQueue(QUEUE_NAME, Buffer.from(JSON.stringify(payload)), {
    persistent: true,
  });
};

export { publishMessage };
