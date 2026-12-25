import { Router, Request, Response } from 'express';
import { UserWallet } from './wallet.model';
import { CreditTransaction } from './credit-transaction.model';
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
      frozenCredits: wallet.frozenCredits,
      dailyUsage: wallet.dailyUsage,
      monthlyUsage: wallet.monthlyUsage,
    });
  } catch (error) {
    console.error('Get wallet error:', error);
    res.status(500).json({ message: 'Failed to fetch wallet' });
  }
});

router.post('/add', async (req: Request, res: Response) => {
  try {
    const { amount, type = 'topup', description = 'Credit top-up' } = req.body;
    const numericAmount = Number(amount);

    if (!numericAmount || numericAmount <= 0) {
      return res.status(400).json({ message: 'Valid positive amount is required.' });
    }
    if (req.auth?.role !== 'admin' && numericAmount > 50) {
      return res.status(403).json({ message: 'Direct credit top-up is capped at 50 credits for non-admin accounts.' });
    }

    let wallet = await UserWallet.findOne({ userId: req.auth!.userId });
    if (!wallet) {
      wallet = await UserWallet.create({ userId: req.auth!.userId, planCredits: 5, topupCredits: 0 });
    }

    const balanceBefore = wallet.planCredits + wallet.topupCredits;
    if (type === 'topup') {
      wallet.topupCredits += numericAmount;
    } else {
      wallet.planCredits += numericAmount;
    }
    await wallet.save();

    await CreditTransaction.create({
      userId: req.auth!.userId,
      type: 'credit',
      source: type === 'topup' ? 'topup' : 'subscription',
      amount: numericAmount,
      balanceBefore,
      balanceAfter: wallet.planCredits + wallet.topupCredits,
      status: 'completed',
      metadata: { description },
    });

    res.json({
      planCredits: wallet.planCredits,
      topupCredits: wallet.topupCredits,
      totalCredits: wallet.planCredits + wallet.topupCredits,
    });
  } catch (error) {
    console.error('Add credits error:', error);
    res.status(500).json({ message: 'Failed to add credits' });
  }
});

router.post('/use', async (req: Request, res: Response) => {
  try {
    const { amount, description = 'Simulation run' } = req.body;
    const numericAmount = Number(amount);

    if (!numericAmount || numericAmount <= 0) {
      return res.status(400).json({ message: 'Valid positive amount is required.' });
    }
    if (req.auth?.role !== 'admin' && numericAmount > 50) {
      return res.status(403).json({ message: 'Direct credit top-up is capped at 50 credits for non-admin accounts.' });
    }

    const wallet = await UserWallet.findOne({ userId: req.auth!.userId });
    if (!wallet) {
      return res.status(404).json({ message: 'Wallet not found' });
    }

    const balanceBefore = wallet.planCredits + wallet.topupCredits;
    if (balanceBefore < numericAmount) {
      return res.status(400).json({ message: 'Insufficient credits' });
    }

    let remaining = numericAmount;
    if (wallet.planCredits >= remaining) {
      wallet.planCredits -= remaining;
      remaining = 0;
    } else {
      remaining -= wallet.planCredits;
      wallet.planCredits = 0;
      wallet.topupCredits = Math.max(0, wallet.topupCredits - remaining);
    }

    wallet.dailyUsage += numericAmount;
    wallet.monthlyUsage += numericAmount;
    await wallet.save();

    await CreditTransaction.create({
      userId: req.auth!.userId,
      type: 'debit',
      source: 'system',
      amount: numericAmount,
      balanceBefore,
      balanceAfter: wallet.planCredits + wallet.topupCredits,
      status: 'completed',
      metadata: { description },
    });

    res.json({
      planCredits: wallet.planCredits,
      topupCredits: wallet.topupCredits,
      totalCredits: wallet.planCredits + wallet.topupCredits,
    });
  } catch (error) {
    console.error('Use credits error:', error);
    res.status(500).json({ message: 'Failed to use credits' });
  }
});

export default router;
