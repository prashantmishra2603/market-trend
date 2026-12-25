import { Router, Request, Response } from 'express';
import { Subscription } from './subscription.model';
import { PLANS, TOPUP_PACKS } from '../../config/constants';
import { authMiddleware } from '../../middleware/auth';

const router = Router();

router.get('/plans', (_req: Request, res: Response) => {
  res.json({ plans: Object.values(PLANS), topupPacks: Object.values(TOPUP_PACKS) });
});

router.get('/current', authMiddleware, async (req: Request, res: Response) => {
  try {
    const subscription = await Subscription.findOne({
      userId: req.auth!.userId,
      status: 'active',
    }).sort({ createdAt: -1 });

    res.json({
      subscription: subscription || {
        planId: 'free_starter',
        status: 'active',
        creditsIncluded: 5,
      },
    });
  } catch (error) {
    console.error('Get subscription error:', error);
    res.status(500).json({ message: 'Failed to load subscription' });
  }
});

export default router;
