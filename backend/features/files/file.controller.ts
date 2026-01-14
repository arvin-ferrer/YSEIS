import { Request, Response } from 'express';
import mongoose from 'mongoose';

export const getFile = async (req: Request, res: Response) => {
  const bucket = new mongoose.mongo.GridFSBucket(mongoose.connection.db!, {
    bucketName: 'uploads',
  });

  try {
    const fileId = new mongoose.Types.ObjectId(req.params.id);

    res.set('Content-Type', 'image/*');

    bucket
      .openDownloadStream(fileId)
      .on('error', () => {
        res.status(404).json({ message: 'File not found' });
      })
      .pipe(res);
  } catch {
    res.status(400).json({ message: 'Invalid file id' });
  }
};
