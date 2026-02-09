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
  
  // Get old status for activity log
  const incident = db.prepare('SELECT status FROM incidents WHERE id = ?').get(id) as any;
  
  // Update incident
  db.prepare(`
    UPDATE incidents 
    SET status = ?, updated_at = ?, resolved_at = ?
    WHERE id = ?
  `).run(status, now, status === 'resolved' ? now : null, id);
  
  // Log the activity
  db.prepare(`
    INSERT INTO activity_log (incident_id, action, details, created_at)
    VALUES (?, ?, ?, ?)
  `).run(id, 'status_changed', `Changed from ${incident.status} to ${status}`, now);
  
  return NextResponse.json({ success: true });
}