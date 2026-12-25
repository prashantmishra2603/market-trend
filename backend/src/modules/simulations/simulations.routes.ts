import { Router, Request, Response } from 'express';
import mongoose from 'mongoose';
import { Simulation } from './simulation.model';
import { Persona } from '../personas/persona.model';
import { UserWallet } from '../wallet/wallet.model';
import { CreditTransaction } from '../wallet/credit-transaction.model';
import { authMiddleware } from '../../middleware/auth';
import { SIMULATION_MODES } from '../../config/constants';
import { env } from '../../config/env';

const router = Router();
router.use(authMiddleware);

interface GeneratedPersonaInput {
  name: string;
  age: number;
  city: string;
  state: string;
  tier: 'tier1' | 'tier2' | 'tier3' | 'rural';
  occupation: string;
  monthlyIncome: string;
  education: string;
  householdSize: number;
  lifestyle: string;
  brandTrust: number;
  priceSensitivity: number;
  purchaseFrequency: string;
  decision: 'strongly_buy' | 'likely_buy' | 'hesitant' | 'unlikely_buy' | 'reject';
  purchaseIntention: number;
  reasoning: string;
  objections: string[];
  suggestedImprovements: string[];
  sentiment: 'positive' | 'neutral' | 'negative';
}

const FALLBACK_TEMPLATES: GeneratedPersonaInput[] = [
  {
    name: 'Aarav Sharma',
    age: 27,
    city: 'Bengaluru',
    state: 'Karnataka',
    tier: 'tier1',
    occupation: 'Software Engineer',
    monthlyIncome: '₹1,20,000',
    education: 'B.Tech',
    householdSize: 2,
    lifestyle: 'Urban Tech-Savvy',
    brandTrust: 78,
    priceSensitivity: 42,
    purchaseFrequency: 'Monthly',
    decision: 'strongly_buy',
    purchaseIntention: 86,
    sentiment: 'positive',
    reasoning: 'Strong product-market fit for convenience-focused metro professionals.',
    objections: ['Wants transparent specs before recurring purchase'],
    suggestedImprovements: ['Offer 14-day starter pack', 'Add UPI Autopay'],
  },
  {
    name: 'Priya Nair',
    age: 32,
    city: 'Jaipur',
    state: 'Rajasthan',
    tier: 'tier2',
    occupation: 'Boutique Owner',
    monthlyIncome: '₹65,000',
    education: 'MBA',
    householdSize: 4,
    lifestyle: 'Value-Conscious Family',
    brandTrust: 68,
    priceSensitivity: 64,
    purchaseFrequency: 'Quarterly',
    decision: 'likely_buy',
    purchaseIntention: 72,
    sentiment: 'positive',
    reasoning: 'Likes the value proposition if bundled pricing is clearly communicated.',
    objections: ['Initial price feels slightly premium for Tier-2'],
    suggestedImprovements: ['Introduce ₹299 trial SKU', 'Highlight local reviews'],
  },
  {
    name: 'Rohit Verma',
    age: 24,
    city: 'Indore',
    state: 'Madhya Pradesh',
    tier: 'tier2',
    occupation: 'Marketing Associate',
    monthlyIncome: '₹42,000',
    education: 'BBA',
    householdSize: 4,
    lifestyle: 'Aspirational Youth',
    brandTrust: 61,
    priceSensitivity: 71,
    purchaseFrequency: 'Occasional',
    decision: 'hesitant',
    purchaseIntention: 54,
    sentiment: 'neutral',
    reasoning: 'Interested in the concept, but comparing with established D2C alternatives.',
    objections: ['Needs COD option and visible customer testimonials'],
    suggestedImprovements: ['Add Cash on Delivery', 'Include comparison chart'],
  },
  {
    name: 'Meera Iyer',
    age: 38,
    city: 'Chennai',
    state: 'Tamil Nadu',
    tier: 'tier1',
    occupation: 'Senior Architect',
    monthlyIncome: '₹1,45,000',
    education: 'M.Arch',
    householdSize: 3,
    lifestyle: 'Quality-First Professional',
    brandTrust: 82,
    priceSensitivity: 35,
    purchaseFrequency: 'Monthly',
    decision: 'strongly_buy',
    purchaseIntention: 88,
    sentiment: 'positive',
    reasoning: 'Appreciates durability, clean positioning, and time-saving benefits.',
    objections: ['Expects fast delivery and easy returns'],
    suggestedImprovements: ['Highlight warranty/guarantee clearly'],
  },
  {
    name: 'Suresh Patil',
    age: 41,
    city: 'Nashik',
    state: 'Maharashtra',
    tier: 'tier3',
    occupation: 'Retail Distributor',
    monthlyIncome: '₹36,000',
    education: 'B.Com',
    householdSize: 5,
    lifestyle: 'Practical Household Buyer',
    brandTrust: 55,
    priceSensitivity: 80,
    purchaseFrequency: 'Occasional',
    decision: 'unlikely_buy',
    purchaseIntention: 38,
    sentiment: 'negative',
    reasoning: 'Prefers familiar offline brands unless pricing is significantly lower.',
    objections: ['Price too high for repeat monthly purchase'],
    suggestedImprovements: ['Launch value-refill pack', 'Partner with local retailers'],
  },
];

async function tryGeminiPersonas(
  title: string,
  scenario: string,
  count: number,
  tierHint?: string
): Promise<GeneratedPersonaInput[] | null> {
  if (!env.GEMINI_API_KEY || env.GEMINI_API_KEY === 'your-gemini-api-key') {
    return null;
  }

  try {
    const prompt = `Roleplay as ${Math.min(count, 10)} distinct Indian consumer personas (diverse ages, cities, tiers, occupations, and income levels) and predict the future market adoption of this product/project:
Title: "${title}"
Scenario: "${scenario}"
Target Tier: "${tierHint || 'mixed (tier1, tier2, tier3, rural)'}"

Think independently as each person and evaluate whether they would adopt/buy this product in the future, why, their objections, and what would make it succeed.
Return ONLY a valid JSON array (no markdown) where each item has:
name, age (number), city, state, tier ("tier1"|"tier2"|"tier3"|"rural"), occupation, monthlyIncome (e.g. "₹75,000"), education, householdSize (number), lifestyle, brandTrust (0-100), priceSensitivity (0-100), purchaseFrequency, decision ("strongly_buy"|"likely_buy"|"hesitant"|"unlikely_buy"|"reject"), purchaseIntention (0-100), reasoning, objections (string[]), suggestedImprovements (string[]), sentiment ("positive"|"neutral"|"negative").`;

    const model = env.GEMINI_MODEL || 'gemini-1.5-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${env.GEMINI_API_KEY}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.7 },
      }),
    });

    if (!response.ok) return null;
    const json = (await response.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const rawText = json.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) return null;

    const cleaned = rawText.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(cleaned);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as GeneratedPersonaInput[];
    }
    return null;
  } catch {
    return null;
  }
}

async function generateSimulationOutcomes(
  simulationId: string,
  title: string,
  scenario: string,
  count: number,
  tierHint?: string
) {
  const totalCount = Math.min(Math.max(count, 5), 25);
  const aiPersonas = await tryGeminiPersonas(title, scenario, totalCount, tierHint);

  const personaDocs = [];
  for (let i = 0; i < totalCount; i++) {
    const src = aiPersonas?.[i] || FALLBACK_TEMPLATES[i % FALLBACK_TEMPLATES.length];
    const variation = aiPersonas?.[i] ? 0 : (i % 5) * 2 - 4;
    const intention = Math.min(98, Math.max(15, Number(src.purchaseIntention || 65) + variation));
    const validTier =
      src.tier === 'tier1' || src.tier === 'tier2' || src.tier === 'tier3' || src.tier === 'rural'
        ? src.tier
        : tierHint === 'tier1' || tierHint === 'tier2' || tierHint === 'tier3' || tierHint === 'rural'
          ? tierHint
          : 'tier1';

    personaDocs.push({
      simulationId,
      personaId: `PER-${String(i + 1).padStart(3, '0')}`,
      name: aiPersonas?.[i]
        ? src.name
        : i < FALLBACK_TEMPLATES.length
          ? src.name
          : `${src.name.split(' ')[0]} #${i + 1}`,
      age: Number(src.age) || 28,
      city: src.city || 'Mumbai',
      state: src.state || 'Maharashtra',
      tier: validTier,
      occupation: src.occupation || 'Working Professional',
      monthlyIncome: src.monthlyIncome || '₹75,000',
      education: src.education || 'Graduate',
      householdSize: Number(src.householdSize) || 3,
      lifestyle: src.lifestyle || 'Urban Digital',
      brandTrust: Number(src.brandTrust) || 70,
      priceSensitivity: Number(src.priceSensitivity) || 55,
      purchaseFrequency: src.purchaseFrequency || 'Monthly',
      decision: src.decision || 'likely_buy',
      purchaseIntention: intention,
      reasoning: aiPersonas?.[i]
        ? src.reasoning
        : `${src.reasoning} Evaluated for "${title}": ${scenario.slice(0, 80)}.`,
      objections: Array.isArray(src.objections) ? src.objections : [],
      suggestedImprovements: Array.isArray(src.suggestedImprovements) ? src.suggestedImprovements : [],
      sentiment: src.sentiment || 'positive',
    });
  }

  const created = await Persona.insertMany(personaDocs);
  const strongBuy = created.filter((p) => p.decision === 'strongly_buy').length;
  const likelyBuy = created.filter((p) => p.decision === 'likely_buy').length;
  const hesitant = created.filter((p) => p.decision === 'hesitant').length;
  const unlikelyBuy = created.filter((p) => p.decision === 'unlikely_buy').length;
  const reject = created.filter((p) => (p.decision as string) === 'reject').length;

  const positiveSentiment = created.filter((p) => p.sentiment === 'positive').length;
  const neutralSentiment = created.filter((p) => p.sentiment === 'neutral').length;
  const negativeSentiment = created.filter((p) => p.sentiment === 'negative').length;

  const adoptionScore = Math.round(
    created.reduce((acc, p) => acc + (p.purchaseIntention || 0), 0) / created.length
  );

  const uniqueObjections = Array.from(
    new Set(created.flatMap((p) => p.objections || []))
  ).slice(0, 4);
  const uniqueRecs = Array.from(
    new Set(created.flatMap((p) => p.suggestedImprovements || []))
  ).slice(0, 4);

  return {
    adoptionScore,
    strongBuy,
    likelyBuy,
    hesitant,
    unlikelyBuy,
    reject,
    positiveSentiment,
    neutralSentiment,
    negativeSentiment,
    topObjections: uniqueObjections.length
      ? uniqueObjections
      : [
          'Initial price sensitivity in Tier-2/Tier-3 markets',
          'Desire for Cash on Delivery and starter trial packs',
        ],
    recommendations: uniqueRecs.length
      ? uniqueRecs
      : [
          'Introduce an entry-level trial SKU to lower first-purchase friction',
          'Highlight UPI & COD payment options prominently on checkout',
        ],
    personas: created.map((p) => p._id),
  };
}

async function deductWalletCredits(userId: string, creditCost: number, simulationId: string, title: string) {
  const wallet = await UserWallet.findOne({ userId });
  if (!wallet) {
    throw new Error('WALLET_NOT_FOUND');
  }
  const available = wallet.planCredits + wallet.topupCredits;
  if (available < creditCost) {
    throw new Error('INSUFFICIENT_CREDITS');
  }

  if (wallet.planCredits >= creditCost) {
    wallet.planCredits -= creditCost;
  } else {
    const rem = creditCost - wallet.planCredits;
    wallet.planCredits = 0;
    wallet.topupCredits = Math.max(0, wallet.topupCredits - rem);
  }
  wallet.dailyUsage += creditCost;
  wallet.monthlyUsage += creditCost;
  await wallet.save();

  await CreditTransaction.create({
    userId,
    type: 'debit',
    source: 'system',
    referenceId: simulationId,
    amount: creditCost,
    balanceBefore: available,
    balanceAfter: wallet.planCredits + wallet.topupCredits,
    status: 'completed',
    metadata: { description: `Simulation run: ${title.slice(0, 60)}` },
  });
}

// Get all simulations for current user
router.get('/', async (req: Request, res: Response) => {
  try {
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    const status = typeof req.query.status === 'string' ? req.query.status.trim() : '';

    const query: Record<string, unknown> = { userId: req.auth!.userId };
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { scenario: { $regex: search, $options: 'i' } },
      ];
    }
    if (status && status !== 'all') {
      query.status = status;
    }

    const simulations = await Simulation.find(query).sort({ createdAt: -1 });
    res.json({ simulations });
  } catch (error) {
    console.error('Get simulations error:', error);
    res.status(500).json({ message: 'Failed to fetch simulations' });
  }
});

// Create & optionally run simulation
router.post('/', async (req: Request, res: Response) => {
  try {
    const {
      title,
      scenario,
      filters = {},
      personaCount = 10,
      mode = 'standard',
      runImmediately = true,
    } = req.body;

    if (!title?.trim() || !scenario?.trim()) {
      return res.status(400).json({ message: 'Title and scenario are required.' });
    }

    const modeKey = (mode in SIMULATION_MODES ? mode : 'standard') as keyof typeof SIMULATION_MODES;
    const creditCost = SIMULATION_MODES[modeKey].creditCost;
    const safePersonaCount = Math.min(Math.max(Number(personaCount) || 10, 5), 100);

    let wallet = await UserWallet.findOne({ userId: req.auth!.userId });
    if (!wallet) {
      wallet = await UserWallet.create({ userId: req.auth!.userId, planCredits: 5, topupCredits: 0 });
    }

    if (runImmediately) {
      const available = wallet.planCredits + wallet.topupCredits;
      if (available < creditCost) {
        return res.status(402).json({
          message: `Insufficient credits. This simulation requires ${creditCost} credit(s), and you have ${available}.`,
        });
      }
    }

    const simulation = await Simulation.create({
      userId: req.auth!.userId,
      title: title.trim(),
      scenario: scenario.trim(),
      filters,
      personaCount: safePersonaCount,
      mode: modeKey,
      status: runImmediately ? 'processing' : 'queued',
      creditCost,
    });

    if (runImmediately) {
      const tierHint = filters?.locations?.[0]?.type;
      const result = await generateSimulationOutcomes(
        String(simulation._id),
        simulation.title,
        simulation.scenario,
        simulation.personaCount,
        tierHint
      );
      simulation.result = result as unknown as typeof simulation.result;
      simulation.status = 'completed';
      await simulation.save();

      // Deduct credits only AFTER simulation & personas succeed
      await deductWalletCredits(req.auth!.userId, creditCost, String(simulation._id), simulation.title);
    }

    const populated = await Simulation.findById(simulation._id).populate('result.personas');
    res.status(201).json({ simulation: populated || simulation });
  } catch (error) {
    console.error('Create simulation error:', error);
    res.status(500).json({ message: 'Failed to create simulation' });
  }
});

// Get single simulation with populated personas
router.get('/:id', async (req: Request, res: Response) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(String(req.params.id))) {
      return res.status(400).json({ message: 'Invalid simulation ID' });
    }
    const simulation = await Simulation.findOne({
      _id: req.params.id,
      userId: req.auth!.userId,
    }).populate('result.personas');

    if (!simulation) {
      return res.status(404).json({ message: 'Simulation not found' });
    }

    res.json({ simulation });
  } catch (error) {
    console.error('Get simulation error:', error);
    res.status(500).json({ message: 'Failed to fetch simulation' });
  }
});

// Run an existing queued/draft simulation
router.post('/:id/run', async (req: Request, res: Response) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(String(req.params.id))) {
      return res.status(400).json({ message: 'Invalid simulation ID' });
    }
    const simulation = await Simulation.findOne({
      _id: req.params.id,
      userId: req.auth!.userId,
    });

    if (!simulation) {
      return res.status(404).json({ message: 'Simulation not found' });
    }

    let wallet = await UserWallet.findOne({ userId: req.auth!.userId });
    if (!wallet) {
      wallet = await UserWallet.create({ userId: req.auth!.userId, planCredits: 5, topupCredits: 0 });
    }
    const available = wallet.planCredits + wallet.topupCredits;
    if (available < simulation.creditCost) {
      return res.status(402).json({
        message: `Insufficient credits. Requires ${simulation.creditCost} credit(s), and you have ${available}.`,
      });
    }

    const tierHint = simulation.filters?.locations?.[0]?.type;
    const result = await generateSimulationOutcomes(
      String(simulation._id),
      simulation.title,
      simulation.scenario,
      simulation.personaCount,
      tierHint
    );
    simulation.result = result as unknown as typeof simulation.result;
    simulation.status = 'completed';
    await simulation.save();

    await deductWalletCredits(req.auth!.userId, simulation.creditCost, String(simulation._id), simulation.title);

    const populated = await Simulation.findById(simulation._id).populate('result.personas');
    res.json({ simulation: populated || simulation });
  } catch (error) {
    console.error('Run simulation error:', error);
    res.status(500).json({ message: 'Failed to run simulation' });
  }
});

// Update simulation
router.put('/:id', async (req: Request, res: Response) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(String(req.params.id))) {
      return res.status(400).json({ message: 'Invalid simulation ID' });
    }
    const { title, scenario, filters, personaCount, mode } = req.body;
    const simulation = await Simulation.findOneAndUpdate(
      { _id: req.params.id, userId: req.auth!.userId },
      {
        $set: {
          ...(title && { title }),
          ...(scenario && { scenario }),
          ...(filters && { filters }),
          ...(personaCount && { personaCount }),
          ...(mode && { mode }),
        },
      },
      { new: true }
    );

    if (!simulation) {
      return res.status(404).json({ message: 'Simulation not found' });
    }

    res.json({ simulation });
  } catch (error) {
    console.error('Update simulation error:', error);
    res.status(500).json({ message: 'Failed to update simulation' });
  }
});

// Delete simulation
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(String(req.params.id))) {
      return res.status(400).json({ message: 'Invalid simulation ID' });
    }
    const simulation = await Simulation.findOneAndDelete({
      _id: req.params.id,
      userId: req.auth!.userId,
    });

    if (!simulation) {
      return res.status(404).json({ message: 'Simulation not found' });
    }

    await Persona.deleteMany({ simulationId: simulation._id });
    res.json({ message: 'Simulation deleted successfully' });
  } catch (error) {
    console.error('Delete simulation error:', error);
    res.status(500).json({ message: 'Failed to delete simulation' });
  }
});

export default router;
