import { NextRequest } from 'next/server';
import { verifyToken } from './jwt';
import { dbConnect } from './dbConnect';

import { IUser, User } from '@/models/User';

export async function requireAdmin(req: NextRequest): Promise<IUser> {
  const auth = req.headers.get('authorization');

  if (!auth || !auth.startsWith('Bearer ')) {
    throw new Response('Unauthorized', { status: 401 });
  }
  const token = auth.replace('Bearer ', '').trim();
  let payload: any;
  try {
    payload = verifyToken<{ userId: string; userType: string }>(token);
    console.log(payload);
  } catch {
    throw new Response('Unauthorized', { status: 401 });
  }
  await dbConnect();
  const user = await User.findById(payload.userId);

  if (!user) throw new Response('Unauthorized', { status: 401 });
  
  return user;
}


export async function requireUser(req: NextRequest): Promise<IUser> {
  const auth = req.headers.get('authorization');

  if (!auth || !auth.startsWith('Bearer ')) {
    throw new Response('Unauthorized', { status: 401 });
  }
  const token = auth.replace('Bearer ', '').trim();
  let payload: any;
  try {
    payload = verifyToken<{ userId: string; userType: string }>(token);

    if(payload.userType !== 'User') {
      throw new Response('Unauthorized', { status: 401 });
    }

  } catch {
    throw new Response('Unauthorized', { status: 401 });
  }
  await dbConnect();
  const user = await User.findById(payload.userId);
  
  if (!user) throw new Response('Unauthorized', { status: 401 });
  
  return user;
}