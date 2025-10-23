/**
 * @swagger
 * /api/signup:
 *   post:
 *     summary: Create a new user account
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: vinay@test.com
 *               password:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       200:
 *         description: Signup successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Signup successful
 *                 user:
 *                   type: object
 *                   properties:
 *                     email:
 *                       type: string
 *                       example: vinay@test.com
 *                     licenseKey:
 *                       type: string
 *                       example: KEY-XYZ123
 *                     licenseStatus:
 *                       type: string
 *                       enum: [pending, active, expired]
 *                       example: pending
 *       400:
 *         description: Missing email or password
 *       409:
 *         description: User already exists
 */



import { NextRequest, NextResponse } from 'next/server';
import { addUser, getUserByEmail } from '../users/store';

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();

  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password required' }, { status: 400 });
  }

  const existing = getUserByEmail(email);
  if (existing) {
    return NextResponse.json({ error: 'User already exists' }, { status: 409 });
  }

  const newUser = addUser(email, password);
  return NextResponse.json({ message: 'Signup successful', user: newUser });
}
