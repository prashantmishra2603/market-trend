import { Router, Request, Response } from 'express';
import { UserWallet } from '../wallet/wallet.model';
import { CreditTransaction } from '../wallet/credit-transaction.model';
import { authMiddleware } from '../../middleware/auth';

const router = Router();
router.use(authMiddleware);

router.get('/', async (req: Request, res: Response) => {
  try {
    let wallet = await UserWallet.findOne({ userId: req.auth!.userId });
    if (!wallet) {
      wallet = await UserWallet.create({
        userId: req.auth!.userId,
        planCredits: 5,
        topupCredits: 0,
      });
    }
    res.json({
      planCredits: wallet.planCredits,
      topupCredits: wallet.topupCredits,
      totalCredits: wallet.planCredits + wallet.topupCredits,
      monthlyUsage: wallet.monthlyUsage,
    });
  } catch (error) {
    console.error('Get credits error:', error);
    res.status(500).json({ message: 'Failed to fetch credits' });
  }
});

router.get('/transactions', async (req: Request, res: Response) => {
  try {
    const transactions = await CreditTransaction.find({ userId: req.auth!.userId })
      .sort({ createdAt: -1 })
      .limit(50);
    res.json({ transactions });
  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({ message: 'Failed to fetch transactions' });
  }
});

export default router;
