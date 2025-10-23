/**
 * @swagger
 * /api/verify-reset-token:
 *   get:
 *     summary: Verify a password reset token
 *     tags:
 *       - Auth
 *     parameters:
 *       - name: token
 *         in: query
 *         required: true
 *         description: Password reset token sent to the user's email
 *         schema:
 *           type: string
 *           example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *     responses:
 *       200:
 *         description: Token is valid
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Token is valid
 *                 email:
 *                   type: string
 *                   example: user@example.com
 *       400:
 *         description: Invalid or expired token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Invalid or expired token
 */



import { NextResponse } from 'next/server';
import { AuthService } from '@/services/AuthService';

export async function GET(req: Request) {
  const url = new URL(req.url);
  const token = url.searchParams.get('token');

  if (!token) {
    return NextResponse.json({ success: false, message: 'Token is required' }, { status: 400 });
  }

  const result = await AuthService.verifyResetToken(token);

  return NextResponse.json(result, {
    status: result.success ? 200 : 400,
  });
}
