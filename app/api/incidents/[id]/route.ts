import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const { status } = body;
  const now = new Date().toISOString();
  
  console.log('Updating incident:', id, 'to status:', status); // Debug log
  
  const result = db.prepare(`
    UPDATE incidents 
    SET status = ?, updated_at = ?, resolved_at = ?
    WHERE id = ?
  `).run(status, now, status === 'resolved' ? now : null, id);
  
  console.log('Update result:', result); // Debug log
  
  return NextResponse.json({ success: true });
}