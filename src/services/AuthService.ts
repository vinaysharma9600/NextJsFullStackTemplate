import { User, IUser } from '@/models/User';
import { dbConnect } from '@/lib/dbConnect';
import { comparePassword, hashPassword } from '@/lib/password';
import { generateToken, verifyToken } from '@/lib/jwt';
import { sendEmail } from '@/lib/email';
import crypto from 'crypto';

interface LoginDTO {
  email: string;
  password: string;
}

interface AuthResponse {
  success: boolean;
  message: string;
  user?: Omit<IUser, 'passwordHash'>;
  token?: string;
}

interface VerifyTokenResponse {
  success: boolean;
  message: string;
  userId?: string; // optional, in case you want to tie it to a user
}

interface ResetPasswordDTO {
  token: string;
  newPassword: string;
}

export class AuthService {
  // Login functionality
  static async login({ email, password }: LoginDTO): Promise<AuthResponse> {
    await dbConnect();

    const user = await User.findOne({ email });
    if (!user) {
      return { success: false, message: 'Invalid credentials' };
    }

    const isValidPassword = await comparePassword(password, user.passwordHash);

    if (!isValidPassword) {
      return { success: false, message: 'Invalid credentials' };
    }

    if (!user.isActive) {
      return { success: false, message: 'Account is deactivated' };
    }

    // Generate JWT token
    const token = generateToken({
      userId: user._id,
      userType: user.userType,
    });

    // Remove sensitive data
    const userWithoutPassword = user.toObject();
    //@ts-ignore
    delete userWithoutPassword.passwordHash;

    return { success: true, message: 'Login successful', user: userWithoutPassword, token };
  }

  // Forget Password functionality
 static async forgotPassword(email: string): Promise<AuthResponse> {
    try {
      await dbConnect();
      const user = await User.findOne({ email });
      if (!user) return { success: true, message: 'If this email exists, a reset link has been sent' };

      const resetToken = crypto.randomBytes(32).toString('hex');
      const resetTokenHash = crypto.createHash('sha256').update(resetToken).digest('hex');

      user.resetPasswordToken = resetTokenHash;
      user.resetPasswordExpires = new Date(Date.now() + 3600000); // 1 hour
      await user.save();

      const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL}/reset-password?token=${resetToken}`;

      await sendEmail({
        to: email,
        subject: 'Password Reset Request',
        html: `
          <h1>Password Reset Request</h1>
          <p>Click this link to reset your password:</p>
          <a href="${resetUrl}">Reset Password</a>
          <p>This link expires in 1 hour.</p>
          <p>If you didn't request this, ignore this email.</p>
        `,
      });

      return { success: true, message: 'Password reset email sent successfully' };
    } catch (error) {
      return { success: false, message: (error as Error).message || 'Failed to send reset email' };
    }
  }

  // Reset Password functionality
  static async resetPassword({ token, newPassword }: ResetPasswordDTO): Promise<AuthResponse> {
    try {
      await dbConnect();

      const resetTokenHash = crypto.createHash('sha256').update(token).digest('hex');
      const user = await User.findOne({
        resetPasswordToken: resetTokenHash,
        resetPasswordExpires: { $gt: Date.now() },
      });

      if (!user) return { success: false, message: 'Invalid or expired reset token' };

      user.passwordHash = await hashPassword(newPassword);
      user.resetPasswordToken = undefined;
      user.resetPasswordExpires = undefined;
      await user.save();

      return { success: true, message: 'Password reset successfully' };
    } catch (error) {
      return { success: false, message: (error as Error).message || 'Failed to reset password' };
    }
  }

  static async verifyResetToken(token: string): Promise<VerifyTokenResponse> {
    try {
      await dbConnect();

      const resetTokenHash = crypto.createHash('sha256').update(token).digest('hex');

      const user = await User.findOne({
        resetPasswordToken: resetTokenHash,
        resetPasswordExpires: { $gt: Date.now() },
      });

      if (!user) {
        return { success: false, message: 'Invalid or expired reset token' };
      }
      //@ts-ignore
      return { success: true, message: 'Token is valid', userId: user._id.toString() };
    } catch (error) {
      return { success: false, message: (error as Error).message || 'Failed to verify reset token' };
    }
  }

  // Change Password (for logged-in users)
  static async changePassword(
    userId: string,
    currentPassword: string,
    newPassword: string
  ): Promise<AuthResponse> {
    try {
      await dbConnect();
      const user = await User.findById(userId);
      if (!user) return { success: false, message: 'User not found' };

      const isValidPassword = await comparePassword(currentPassword, user.passwordHash);
      if (!isValidPassword) return { success: false, message: 'Current password is incorrect' };

      user.passwordHash = await hashPassword(newPassword);
      await user.save();

      return { success: true, message: 'Password changed successfully' };
    } catch (error) {
      return { success: false, message: (error as Error).message || 'Failed to change password' };
    }
  }
}