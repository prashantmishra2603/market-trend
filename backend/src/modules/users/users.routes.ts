import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { User } from './user.model';
import { authMiddleware } from '../../middleware/auth';

const router = Router();
router.use(authMiddleware);

router.get('/me', async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.auth!.userId).select('-passwordHash');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ user });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ message: 'Failed to fetch user' });
  }
});

router.put('/me', async (req: Request, res: Response) => {
  try {
    const { name, company, industry, bio } = req.body;
    const user = await User.findById(req.auth!.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (name?.trim()) user.name = name.trim();
    user.profile = {
      ...user.profile,
      ...(company !== undefined ? { company } : {}),
      ...(industry !== undefined ? { industry } : {}),
      ...(bio !== undefined ? { bio } : {}),
    };

    await user.save();
    res.json({
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        profile: user.profile,
      },
    });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ message: 'Failed to update profile' });
  }
});

router.put('/password', async (req: Request, res: Response) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword || newPassword.length < 8) {
      return res.status(400).json({ message: 'Valid current and new password (min 8 chars) required.' });
    }

    const user = await User.findById(req.auth!.userId);
    if (!user || !user.passwordHash) {
      return res.status(404).json({ message: 'User not found' });
    }

    const valid = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!valid) {
      return res.status(401).json({ message: 'Current password is incorrect.' });
    }

    user.passwordHash = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.json({ message: 'Password updated successfully' });
  } catch (error) {
    console.error('Password change error:', error);
    res.status(500).json({ message: 'Failed to update password' });
  }
});

router.delete('/me', async (req: Request, res: Response) => {
  try {
    await User.findByIdAndDelete(req.auth!.userId);
    res.clearCookie('accessToken');
    res.clearCookie('refreshToken');
    res.json({ message: 'Account deleted successfully' });
  } catch (error) {
    console.error('Delete account error:', error);
    res.status(500).json({ message: 'Failed to delete account' });
  }
});

export default router;
