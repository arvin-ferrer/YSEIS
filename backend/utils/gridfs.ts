import mongoose from 'mongoose';
import { Readable } from 'stream';

export const uploadToGridFS = (file: Express.Multer.File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const db = mongoose.connection.db;
    if (!db) {
      return reject(new Error('Database not connected'));
    }

    const bucket = new mongoose.mongo.GridFSBucket(db, {
      bucketName: 'uploads',
    });

    const filename = `${Date.now()}-${file.originalname}`;
    const uploadStream = bucket.openUploadStream(filename, {
      contentType: file.mimetype,
    });

    const readableStream = new Readable();
    readableStream.push(file.buffer);
    readableStream.push(null);

    readableStream
      .pipe(uploadStream)
      .on('error', err => reject(err))
      .on('finish', () => {
        resolve(uploadStream.id.toString());
      });
  });
};
