import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '@/lib/prisma';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    try {
      const total = await prisma.task.count();
      const completed = await prisma.task.count({ where: { completed: true } });
      const pending = await prisma.task.count({ where: { completed: false } });
      const urgent = await prisma.task.count({ where: { priority: 'URGENT' } });

      const stats = {
        total,
        completed,
        pending,
        urgent,
      };

      res.status(200).json(stats);
    } catch (error) {
      console.error('Error fetching stats:', error);
      res.status(500).json({ error: 'Failed to fetch stats' });
    }
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}