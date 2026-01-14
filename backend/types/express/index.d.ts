import 'express';
import 'multer';

declare module 'express' {
  export interface Request {
    userId?: string;
    userRole?: string;
    token?: string;
  }
}

declare global {
  namespace Express {
    namespace Multer {
      interface File {
        id: mongoose.Types.ObjectId;
        filename: string;
        metadata?: any;
        bucketName?: string;
      }
    }
  }
}
