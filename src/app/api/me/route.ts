/**
 * @swagger
 * /api/me:
 *   get:
 *     summary: Get the currently authenticated user's profile
 *     description: Returns user details for the provided JWT token in the Authorization header.
 *     tags:
 *       - Auth
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User profile retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   example: 64f1a2b3c4d5e6f789012345
 *                 firstName:
 *                   type: string
 *                   example: Vinay
 *                 lastName:
 *                   type: string
 *                   example: Sharma
 *                 email:
 *                   type: string
 *                   example: vinay@test.com
 *                 userType:
 *                   type: string
 *                   enum: [Admin, User]
 *                   example: User
 *                 isActive:
 *                   type: boolean
 *                   example: true
 *                 licenseKey:
 *                   type: string
 *                   example: ABC123-DEF456
 *                 numberOfLicenses:
 *                   type: integer
 *                   example: 5
 *       401:
 *         description: Unauthorized or invalid token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Invalid or expired token
 *       404:
 *         description: User not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: User not found
 */


import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/jwt';
import { UserService } from '@/services/UserService';

export async function GET(req: NextRequest) {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const token = authHeader.split(' ')[1]; // Extract the token
    const decoded: any = await verifyToken(token);
    const user = await UserService.getUserById(decoded.userId);

    if (!user) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }

    return NextResponse.json(user);
  } catch (error) {
    console.error('Auth error:', error);
    return NextResponse.json({ message: 'Invalid or expired token' }, { status: 401 });
  }
}
