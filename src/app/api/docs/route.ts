import { NextResponse } from 'next/server';
import { spec } from '../../../../scripts/generate-swagger.js';

export async function GET() {
  return NextResponse.json(spec);
}