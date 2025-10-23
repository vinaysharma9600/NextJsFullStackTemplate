/**
 * @swagger
 * /api/login:
 *   post:
 *     summary: Logs in a user with email and password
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
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Login successful
 *                 licenseKey:
 *                   type: string
 *                   example: ABC123-DEF456
 *                 licenseStatus:
 *                   type: string
 *                   enum: [active, pending, expired]
 *                   example: active
 *                 availableLicenseCount:
 *                   type: integer
 *                   example: 5
 *       401:
 *         description: Invalid credentials
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: Invalid credentials
 */



import { NextRequest, NextResponse } from 'next/server';


import { AuthService } from '@/services/AuthService';


export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { success: false, message: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Use AuthService to handle login
    const result = await AuthService.login({ email, password });

    if (!result.success) {
      return NextResponse.json(
        { success: false, message: result.message },
        { status: 401 }
      );
    }

    // Customize response if you have license info
    const user = result.user!;
    const responseData = {
      success: true,
      message: result.message,
      token: result.token,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        userType: user.userType,
        isActive: user.isActive,
      },
      // Example license info (replace with actual logic if needed)
      licenseKey: user.licenseKey || null,
      licenseStatus: user.isActive ? 'active' : 'pending',
      availableLicenseCount: user.numberOfLicenses || 0,
    };


    
    return NextResponse.json(responseData, { status: 200 });
  } catch (error: any) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Login failed' },
      { status: 500 }
    );
  }
}