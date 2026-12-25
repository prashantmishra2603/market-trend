import { Router, Request, Response } from 'express';
import mongoose from 'mongoose';
import { Persona } from './persona.model';
import { Simulation } from '../simulations/simulation.model';
import { authMiddleware } from '../../middleware/auth';

const router = Router();
router.use(authMiddleware);

async function verifyPersonaOwnership(personaId: string, userId: string) {
  if (!mongoose.Types.ObjectId.isValid(personaId)) return null;
  const persona = await Persona.findById(personaId);
  if (!persona) return null;
  const sim = await Simulation.findOne({ _id: persona.simulationId, userId }).select('_id');
  if (!sim) return null;
  return persona;
}

router.get('/', async (req: Request, res: Response) => {
  try {
    const tier = typeof req.query.tier === 'string' ? req.query.tier : '';
    const userSimulations = await Simulation.find({ userId: req.auth!.userId }).select('_id');
    const simIds = userSimulations.map((s) => s._id);

    const query: Record<string, unknown> = { simulationId: { $in: simIds } };
    if (tier && tier !== 'all') {
      query.tier = tier;
    }

    const personas = await Persona.find(query).sort({ createdAt: -1 }).limit(100);
    res.json({ personas });
  } catch (error) {
    console.error('Get personas error:', error);
    res.status(500).json({ message: 'Failed to fetch personas' });
  }
});

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const persona = await verifyPersonaOwnership(String(req.params.id), req.auth!.userId);
    if (!persona) {
      return res.status(404).json({ message: 'Persona not found' });
    }
    res.json({ persona });
  } catch (error) {
    console.error('Get persona error:', error);
    res.status(500).json({ message: 'Failed to fetch persona' });
  }
});

router.post('/', async (req: Request, res: Response) => {
  try {
    const {
      simulationId,
      name,
      age = 28,
      city = 'Mumbai',
      state = 'Maharashtra',
      tier = 'tier1',
      occupation = 'Working Professional',
      monthlyIncome = '₹75,000',
      education = 'Graduate',
      householdSize = 3,
      lifestyle = 'Urban Digital',
      reasoning = 'Custom consumer persona created for market validation.',
      sentiment = 'positive',
      decision = 'likely_buy',
      purchaseIntention = 75,
    } = req.body;

    if (!name?.trim()) {
      return res.status(400).json({ message: 'Persona name is required.' });
    }

    let targetSimId = simulationId;
    if (targetSimId) {
      if (!mongoose.Types.ObjectId.isValid(targetSimId)) {
        return res.status(400).json({ message: 'Invalid simulation ID.' });
      }
      const ownedSim = await Simulation.findOne({ _id: targetSimId, userId: req.auth!.userId }).select('_id');
      if (!ownedSim) {
        return res.status(403).json({ message: 'You do not have access to this simulation.' });
      }
    } else {
      let defaultSim = await Simulation.findOne({ userId: req.auth!.userId });
      if (!defaultSim) {
        defaultSim = await Simulation.create({
          userId: req.auth!.userId,
          title: 'Custom Persona Library',
          scenario: 'General consumer persona repository',
          filters: {},
          personaCount: 1,
          mode: 'standard',
          status: 'completed',
          creditCost: 0,
        });
      }
      targetSimId = defaultSim._id;
    }

    const persona = await Persona.create({
      simulationId: targetSimId,
      personaId: `PER-${Date.now().toString().slice(-4)}`,
      name: String(name).trim().slice(0, 80),
      age: Math.min(Math.max(Number(age) || 28, 18), 90),
      city: String(city).trim(),
      state: String(state).trim(),
      tier,
      occupation: String(occupation).trim(),
      monthlyIncome: String(monthlyIncome).trim(),
      education: String(education).trim(),
      householdSize: Math.min(Math.max(Number(householdSize) || 3, 1), 15),
      lifestyle,
      brandTrust: 70,
      priceSensitivity: 55,
      purchaseFrequency: 'Monthly',
      decision,
      purchaseIntention: Math.min(Math.max(Number(purchaseIntention) || 75, 0), 100),
      reasoning,
      objections: [],
      suggestedImprovements: [],
      sentiment,
    });

    res.status(201).json({ persona });
  } catch (error) {
    console.error('Create persona error:', error);
    res.status(500).json({ message: 'Failed to create persona' });
  }
});

router.put('/:id', async (req: Request, res: Response) => {
  try {
    const persona = await verifyPersonaOwnership(String(req.params.id), req.auth!.userId);
    if (!persona) {
      return res.status(404).json({ message: 'Persona not found' });
    }

    const allowed = ['name', 'age', 'city', 'state', 'tier', 'occupation', 'monthlyIncome', 'reasoning'] as const;
    for (const key of allowed) {
      if (req.body[key] !== undefined) {
        (persona as unknown as Record<string, unknown>)[key] = req.body[key];
      }
    }
    await persona.save();
    res.json({ persona });
  } catch (error) {
    console.error('Update persona error:', error);
    res.status(500).json({ message: 'Failed to update persona' });
  }
});

router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const persona = await verifyPersonaOwnership(String(req.params.id), req.auth!.userId);
    if (!persona) {
      return res.status(404).json({ message: 'Persona not found' });
    }
    await Persona.deleteOne({ _id: persona._id });
    res.json({ message: 'Persona deleted successfully' });
  } catch (error) {
    console.error('Delete persona error:', error);
    res.status(500).json({ message: 'Failed to delete persona' });
  }
});

export default router;
