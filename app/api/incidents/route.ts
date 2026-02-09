import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
  const incidents = db.prepare('SELECT * FROM incidents ORDER BY created_at DESC').all();
  return NextResponse.json(incidents);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { title, description, priority, category } = body;
  
  const now = new Date().toISOString();
  
  const result = db.prepare(`
    INSERT INTO incidents (title, description, priority, category, status, created_at, updated_at)
    VALUES (?, ?, ?, ?, 'open', ?, ?)
  `).run(title, description, priority, category, now, now);
  
  return NextResponse.json({ id: result.lastInsertRowid, success: true });
}
