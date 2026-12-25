import { Router, Request, Response } from 'express';
import { Simulation } from '../simulations/simulation.model';
import { Persona } from '../personas/persona.model';
import { authMiddleware } from '../../middleware/auth';

const router = Router();
router.use(authMiddleware);

router.get('/', async (req: Request, res: Response) => {
  try {
    const simulations = await Simulation.find({ userId: req.auth!.userId }).sort({ createdAt: -1 });
    const simIds = simulations.map((s) => s._id);
    const personas = await Persona.find({ simulationId: { $in: simIds } });

    const completed = simulations.filter((s) => s.status === 'completed');
    const avgAdoptionScore = completed.length
      ? Math.round(completed.reduce((sum, s) => sum + (s.result?.adoptionScore || 0), 0) / completed.length)
      : 0;

    const tiers = ['tier1', 'tier2', 'tier3', 'rural'] as const;
    const segmentBreakdown = tiers.map((tier) => {
      const group = personas.filter((p) => p.tier === tier);
      const avgIntent = group.length
        ? Math.round(group.reduce((sum, p) => sum + (p.purchaseIntention || 0), 0) / group.length)
        : 0;
      const positive = group.filter((p) => p.sentiment === 'positive').length;
      const positivePct = group.length ? Math.round((positive / group.length) * 100) : 0;
      return {
        tier,
        count: group.length,
        avgIntent,
        positivePct,
      };
    });

    res.json({
      totalSimulations: simulations.length,
      completedSimulations: completed.length,
      totalPersonas: personas.length,
      avgAdoptionScore,
      segmentBreakdown,
      recentSimulations: simulations.slice(0, 5),
    });
  } catch (error) {
    console.error('Get analytics error:', error);
    res.status(500).json({ message: 'Failed to fetch analytics' });
  }
});

export default router;
