import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const comments = db.prepare('SELECT * FROM comments WHERE incident_id = ? ORDER BY created_at DESC').all(id);
  return NextResponse.json(comments);
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const { author, content } = body;
  const now = new Date().toISOString();
  
  const result = db.prepare(`
    INSERT INTO comments (incident_id, author, content, created_at)
    VALUES (?, ?, ?, ?)
  `).run(id, author, content, now);
  
  return NextResponse.json({ id: result.lastInsertRowid, success: true });
}