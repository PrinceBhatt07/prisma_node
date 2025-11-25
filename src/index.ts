import express from 'express';
import type { Express, Request, Response } from 'express';
import { PORT } from './secrets';
import rootRouters from './routes';
const app:Express = express();
import { PrismaClient } from './generated/prisma/client';

app.use(express.json());

app.use('/api',rootRouters);

export const prismaClient = new PrismaClient({
    log: ['query']
});

app.listen(PORT, () => {
  console.log('Server is running on http://localhost:3000');
});