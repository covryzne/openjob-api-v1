import 'dotenv/config';
import amqplib from 'amqplib';
import nodemailer from 'nodemailer';
import pg from 'pg';

const { Pool } = pg;

const QUEUE_NAME = 'application_notifications';

const pool = new Pool();

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: Number(process.env.MAIL_PORT || 587),
  secure: Number(process.env.MAIL_PORT) === 465,
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASSWORD,
  },
});

const getApplicationNotificationData = async (applicationId) => {
  const result = await pool.query(
    `SELECT
       a.id AS application_id,
       a.cover_letter,
       a.status,
       applicant.name AS applicant_name,
       applicant.email AS applicant_email,
       j.title AS job_title,
       c.name AS company_name,
       owner.name AS owner_name,
       owner.email AS owner_email
     FROM applications a
     JOIN users applicant ON applicant.id = a.user_id
     JOIN jobs j ON j.id = a.job_id
     JOIN companies c ON c.id = j.company_id
     JOIN users owner ON owner.id = c.user_id
     WHERE a.id = $1`,
    [applicationId],
  );

  return result.rows[0];
};

const sendApplicationEmail = async (data) => {
  await transporter.sendMail({
    from: `"OpenJob" <${process.env.MAIL_USER}>`,
    to: data.owner_email,
    subject: `Lamaran baru untuk ${data.job_title}`,
    text: `
Halo ${data.owner_name},

Ada lamaran baru untuk posisi ${data.job_title} di ${data.company_name}.

Pelamar:
Nama: ${data.applicant_name}
Email: ${data.applicant_email}

Cover Letter:
${data.cover_letter || '-'}

Silakan cek dashboard OpenJob untuk detail lamaran.
`.trim(),
  });
};

const startConsumer = async () => {
  const connection = await amqplib.connect({
    hostname: process.env.RABBITMQ_HOST,
    port: Number(process.env.RABBITMQ_PORT || 5672),
    username: process.env.RABBITMQ_USER,
    password: process.env.RABBITMQ_PASSWORD,
  });

  const channel = await connection.createChannel();

  await channel.assertQueue(QUEUE_NAME, { durable: true });
  channel.prefetch(1);

  console.log(`Consumer listening on queue: ${QUEUE_NAME}`);

  channel.consume(QUEUE_NAME, async (message) => {
    if (!message) return;

    try {
      const payload = JSON.parse(message.content.toString());
      const applicationId = payload.application_id;

      if (!applicationId) {
        console.error('Invalid payload: application_id is missing');
        channel.ack(message);
        return;
      }

      const notificationData =
        await getApplicationNotificationData(applicationId);

      if (!notificationData) {
        console.error(`Application not found: ${applicationId}`);
        channel.ack(message);
        return;
      }

      await sendApplicationEmail(notificationData);

      console.log(
        `Email sent to ${notificationData.owner_email} for application ${applicationId}`,
      );

      channel.ack(message);
    } catch (error) {
      console.error('Failed to process message:', error);
      channel.nack(message, false, true);
    }
  });
};

startConsumer().catch((error) => {
  console.error('Consumer failed to start:', error);
  process.exit(1);
});
