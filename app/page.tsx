'use client';

import { useState, useEffect } from 'react';
import { AlertCircle, CheckCircle, Clock, Plus, X, MessageSquare, Activity } from 'lucide-react';

type Incident = {
  id: number;
  title: string;
  description: string;
  status: 'open' | 'in_progress' | 'resolved';
  priority: 'low' | 'medium' | 'high' | 'critical';
  category: string;
  created_at: string;
  updated_at: string;
};

type Comment = {
  id: number;
  incident_id: number;
  author: string;
  content: string;
  created_at: string;
};

type ActivityLog = {
  id: number;
  incident_id: number;
  action: string;
  details: string;
  created_at: string;
};

export default function Home() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedIncident, setSelectedIncident] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchIncidents = async () => {
    const res = await fetch('/api/incidents');
    const data = await res.json();
    setIncidents(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchIncidents();
  }, []);

  const stats = {
    total: incidents.length,
    open: incidents.filter(i => i.status === 'open').length,
    inProgress: incidents.filter(i => i.status === 'in_progress').length,
    resolved: incidents.filter(i => i.status === 'resolved').length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">City of Calgary</h1>
              <p className="text-sm text-gray-600">IT Incident Tracker</p>
            </div>
            <div className="flex gap-2">
              <a
                href="/docs"
                className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200"
              >
                Documentation
              </a>
              <button
                onClick={() => setShowForm(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
              >
                <Plus size={20} />
                New Incident
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <StatCard label="Total Incidents" value={stats.total} icon={<AlertCircle />} color="blue" />
          <StatCard label="Open" value={stats.open} icon={<Clock />} color="yellow" />
          <StatCard label="In Progress" value={stats.inProgress} icon={<Clock />} color="orange" />
          <StatCard label="Resolved" value={stats.resolved} icon={<CheckCircle />} color="green" />
        </div>

        {/* Incidents List */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold">Recent Incidents</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {loading ? (
              <p className="px-6 py-8 text-center text-gray-500">Loading...</p>
            ) : incidents.length === 0 ? (
              <p className="px-6 py-8 text-center text-gray-500">No incidents yet. Create your first one!</p>
            ) : (
              incidents.map((incident) => (
                <IncidentRow 
                  key={incident.id} 
                  incident={incident} 
                  onUpdate={fetchIncidents}
                  onClick={() => setSelectedIncident(incident.id)}
                />
              ))
            )}
          </div>
        </div>
      </main>

      {/* New Incident Form Modal */}
      {showForm && <IncidentForm onClose={() => setShowForm(false)} onSuccess={fetchIncidents} />}
      
      {/* Incident Detail Modal */}
      {selectedIncident && (
        <IncidentDetail
          incidentId={selectedIncident}
          onClose={() => setSelectedIncident(null)}
          onUpdate={fetchIncidents}
        />
      )}
    </div>
  );
}

function StatCard({ label, value, icon, color }: any) {
  const colors = {
    blue: 'bg-blue-100 text-blue-600',
    yellow: 'bg-yellow-100 text-yellow-600',
    orange: 'bg-orange-100 text-orange-600',
    green: 'bg-green-100 text-green-600',
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600">{label}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
        </div>
        <div className={`p-3 rounded-lg ${colors[color as keyof typeof colors]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

function IncidentRow({ incident, onUpdate, onClick }: { incident: Incident; onUpdate: () => void; onClick: () => void }) {
  const priorityColors = {
    low: 'bg-gray-100 text-gray-800',
    medium: 'bg-blue-100 text-blue-800',
    high: 'bg-orange-100 text-orange-800',
    critical: 'bg-red-100 text-red-800',
  };

  const statusColors = {
    open: 'bg-yellow-100 text-yellow-800',
    in_progress: 'bg-blue-100 text-blue-800',
    resolved: 'bg-green-100 text-green-800',
  };

  const handleStatusChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    e.stopPropagation();
    const newStatus = e.target.value;
    await fetch(`/api/incidents/${incident.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    });
    onUpdate();
  };

  return (
    <div className="px-6 py-4 hover:bg-gray-50 cursor-pointer" onClick={onClick}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="font-medium text-gray-900">{incident.title}</h3>
          <p className="text-sm text-gray-600 mt-1">{incident.description}</p>
          <div className="flex gap-2 mt-2 items-center">
            <span className={`text-xs px-2 py-1 rounded ${priorityColors[incident.priority]}`}>
              {incident.priority}
            </span>
            
            {/* Status Dropdown */}
            <select
              value={incident.status}
              onChange={handleStatusChange}
              onClick={(e) => e.stopPropagation()}
              className={`text-xs px-2 py-1 rounded border-0 cursor-pointer ${statusColors[incident.status]}`}
            >
              <option value="open">open</option>
              <option value="in_progress">in progress</option>
              <option value="resolved">resolved</option>
            </select>
            
            <span className="text-xs px-2 py-1 rounded bg-gray-100 text-gray-800">
              {incident.category}
            </span>
          </div>
        </div>
        <div className="text-sm text-gray-500">
          {new Date(incident.created_at).toLocaleDateString()}
        </div>
      </div>
    </div>
  );
}

function IncidentDetail({ incidentId, onClose, onUpdate }: { incidentId: number; onClose: () => void; onUpdate: () => void }) {
  const [incident, setIncident] = useState<Incident | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [activity, setActivity] = useState<ActivityLog[]>([]);
  const [activeTab, setActiveTab] = useState<'comments' | 'activity'>('comments');
  const [newComment, setNewComment] = useState({ author: '', content: '' });

  useEffect(() => {
    fetchIncidentDetails();
  }, [incidentId]);

  const fetchIncidentDetails = async () => {
    const [incidentRes, commentsRes, activityRes] = await Promise.all([
      fetch('/api/incidents'),
      fetch(`/api/incidents/${incidentId}/comments`),
      fetch(`/api/incidents/${incidentId}/activity`),
    ]);
    
    const incidents = await incidentRes.json();
    const incident = incidents.find((i: Incident) => i.id === incidentId);
    const commentsData = await commentsRes.json();
    const activityData = await activityRes.json();
    
    setIncident(incident);
    setComments(commentsData);
    setActivity(activityData);
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.author || !newComment.content) return;
    
    await fetch(`/api/incidents/${incidentId}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newComment),
    });
    
    setNewComment({ author: '', content: '' });
    fetchIncidentDetails();
  };

  if (!incident) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-start">
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900">{incident.title}</h2>
            <p className="text-sm text-gray-600 mt-1">{incident.description}</p>
            <div className="flex gap-2 mt-3">
              <span className={`text-xs px-2 py-1 rounded ${
                incident.priority === 'critical' ? 'bg-red-100 text-red-800' :
                incident.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                incident.priority === 'medium' ? 'bg-blue-100 text-blue-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {incident.priority}
              </span>
              <span className={`text-xs px-2 py-1 rounded ${
                incident.status === 'resolved' ? 'bg-green-100 text-green-800' :
                incident.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                'bg-yellow-100 text-yellow-800'
              }`}>
                {incident.status.replace('_', ' ')}
              </span>
              <span className="text-xs px-2 py-1 rounded bg-gray-100 text-gray-800">
                {incident.category}
              </span>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <div className="flex px-6">
            <button
              onClick={() => setActiveTab('comments')}
              className={`py-3 px-4 border-b-2 font-medium text-sm ${
                activeTab === 'comments'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <MessageSquare size={16} />
                Comments ({comments.length})
              </div>
            </button>
            <button
              onClick={() => setActiveTab('activity')}
              className={`py-3 px-4 border-b-2 font-medium text-sm ${
                activeTab === 'activity'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <Activity size={16} />
                Activity ({activity.length})
              </div>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'comments' ? (
            <div className="space-y-4">
              {/* Add Comment Form */}
              <form onSubmit={handleAddComment} className="bg-gray-50 p-4 rounded-lg space-y-3">
                <input
                  type="text"
                  placeholder="Your name"
                  value={newComment.author}
                  onChange={(e) => setNewComment({ ...newComment, author: e.target.value })}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-900"
                  required
                />
                <textarea
                  placeholder="Add a comment..."
                  value={newComment.content}
                  onChange={(e) => setNewComment({ ...newComment, content: e.target.value })}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-900"
                  rows={3}
                  required
                />
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700"
                >
                  Add Comment
                </button>
              </form>

              {/* Comments List */}
              {comments.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No comments yet. Be the first to comment!</p>
              ) : (
                comments.map((comment) => (
                  <div key={comment.id} className="bg-white border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-medium text-gray-900">{comment.author}</span>
                      <span className="text-xs text-gray-500">
                        {new Date(comment.created_at).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-gray-700 text-sm">{comment.content}</p>
                  </div>
                ))
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {activity.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No activity yet.</p>
              ) : (
                activity.map((log) => (
                  <div key={log.id} className="flex gap-3 items-start">
                    <div className="bg-blue-100 p-2 rounded-full">
                      <Activity size={16} className="text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{log.details}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(log.created_at).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function IncidentForm({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    category: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    await fetch('/api/incidents', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <h2 className="text-xl font-bold mb-4 text-gray-900">Report New Incident</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-900">Title</label>
            <input
              type="text"
              required
              className="w-full border border-gray-300 rounded px-3 py-2 text-gray-900"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-900">Description</label>
            <textarea
              required
              rows={3}
              className="w-full border border-gray-300 rounded px-3 py-2 text-gray-900"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-900">Category</label>
            <select
              required
              className="w-full border border-gray-300 rounded px-3 py-2 text-gray-900"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            >
              <option value="">Select category</option>
              <option value="Hardware">Hardware</option>
              <option value="Software">Software</option>
              <option value="Network">Network</option>
              <option value="Security">Security</option>
              <option value="Access">Access</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-900">Priority</label>
            <select
              className="w-full border border-gray-300 rounded px-3 py-2 text-gray-900"
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>

          <div className="flex gap-2 pt-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
            >
              Submit
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 text-gray-800 py-2 rounded hover:bg-gray-300"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}