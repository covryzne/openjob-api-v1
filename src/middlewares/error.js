import multer from 'multer';
import { ClientError } from '../exceptions/index.js';

const errorMiddleware = (err, req, res, next) => {
  // handle PostgreSQL invalid UUID format error
  if (err.code === '22P02') {
    return res.status(404).json({
      status: 'failed',
      message: 'Resource tidak ditemukan',
    });
  }

  if (err instanceof multer.MulterError) {
    return res.status(400).json({
      status: 'failed',
      message: 'Ukuran file melebihi batas maksimal 5MB',
    });
  }

  if (err instanceof ClientError) {
    return res.status(err.statusCode).json({
      status: 'failed',
      message: err.message,
    });
  }

  console.error(err);
  return res.status(500).json({
    status: 'error',
    message: 'Internal server error',
  });
};

export default errorMiddleware;
