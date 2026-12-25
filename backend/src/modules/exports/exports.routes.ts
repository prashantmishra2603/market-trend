import { Router, Request, Response } from 'express';
import mongoose from 'mongoose';
import { Simulation } from '../simulations/simulation.model';
import { authMiddleware } from '../../middleware/auth';

const router = Router();
router.use(authMiddleware);

router.get('/simulations/:id/csv', async (req: Request, res: Response) => {
  try {
    const simId = String(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(simId)) {
      return res.status(400).json({ message: 'Invalid simulation ID' });
    }

    const simulation = await Simulation.findOne({
      _id: req.params.id,
      userId: req.auth!.userId,
    }).populate('result.personas');

    if (!simulation) {
      return res.status(404).json({ message: 'Simulation not found' });
    }

    const personas = (simulation.result?.personas || []) as unknown as Array<{
      name: string;
      age: number;
      city: string;
      tier: string;
      occupation: string;
      monthlyIncome: string;
      decision: string;
      purchaseIntention: number;
      sentiment: string;
      reasoning: string;
    }>;

    const header = ['Name', 'Age', 'City', 'Tier', 'Occupation', 'Income', 'Decision', 'Intention %', 'Sentiment', 'Reasoning'];
    const rows = personas.map((p) => [
      p.name,
      String(p.age),
      p.city,
      p.tier,
      p.occupation,
      p.monthlyIncome,
      p.decision,
      String(p.purchaseIntention),
      p.sentiment,
      p.reasoning,
    ]);

    const csv = [header, ...rows]
      .map((r) => r.map((v) => `"${String(v || '').replace(/"/g, '""')}"`).join(','))
      .join('\n');

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="simulation-${simulation._id}.csv"`);
    res.send(csv);
  } catch (error) {
    console.error('Export CSV error:', error);
    res.status(500).json({ message: 'Failed to export simulation CSV' });
  }
});

export default router;
