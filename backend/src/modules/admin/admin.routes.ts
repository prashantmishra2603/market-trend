import { Router, Request, Response } from 'express';
import { User } from '../users/user.model';
import { Simulation } from '../simulations/simulation.model';
import { Persona } from '../personas/persona.model';
import { authMiddleware, adminMiddleware } from '../../middleware/auth';

const router = Router();
router.use(authMiddleware, adminMiddleware);

router.get('/stats', async (_req: Request, res: Response) => {
  try {
    const [usersCount, simulationsCount, personasCount] = await Promise.all([
      User.countDocuments(),
      Simulation.countDocuments(),
      Persona.countDocuments(),
    ]);
    res.json({ usersCount, simulationsCount, personasCount });
  } catch (error) {
    console.error('Admin stats error:', error);
    res.status(500).json({ message: 'Failed to fetch admin stats' });
  }
});

router.get('/users', async (_req: Request, res: Response) => {
  try {
    const users = await User.find().select('-passwordHash').sort({ createdAt: -1 }).limit(100);
    res.json({ users });
  } catch (error) {
    console.error('Admin users error:', error);
    res.status(500).json({ message: 'Failed to fetch users' });
  }
});

export default router;
