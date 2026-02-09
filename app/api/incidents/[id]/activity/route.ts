import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const activity = db.prepare('SELECT * FROM activity_log WHERE incident_id = ? ORDER BY created_at DESC').all(id);
  return NextResponse.json(activity);
}