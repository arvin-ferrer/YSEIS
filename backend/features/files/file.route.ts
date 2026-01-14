import express from 'express';
import { getFile } from './file.controller';

const fileRouter = express.Router();

fileRouter.get('/:id', getFile);

export default fileRouter;
