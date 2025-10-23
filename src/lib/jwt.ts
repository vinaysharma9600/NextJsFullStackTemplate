import jwt, { SignOptions } from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET as string;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1h';

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET must be set in environment');
}

// Generate JWT token
export function generateToken(payload: object, options?: SignOptions): string {
  //@ts-ignore
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN, ...options });
}

// Verify JWT token
export function verifyToken<T>(token: string): T {

  try {
    
    return jwt.verify(token, JWT_SECRET) as T;
  } catch (error) {
     
    throw new Error('Invalid or expired token');
  }
}
