'use client';

import { useState, useEffect } from 'react';
import { AlertCircle, CheckCircle, Clock, Plus } from 'lucide-react';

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

export default function Home() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [showForm, setShowForm] = useState(false);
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
            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
            >
              <Plus size={20} />
              New Incident
            </button>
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
                <IncidentRow key={incident.id} incident={incident} onUpdate={fetchIncidents} />
              ))
            )}
          </div>
        </div>
      </main>

      {/* New Incident Form Modal */}
      {showForm && <IncidentForm onClose={() => setShowForm(false)} onSuccess={fetchIncidents} />}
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

function IncidentRow({ incident, onUpdate }: { incident: Incident; onUpdate: () => void }) {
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

  const handleStatusChange = async (newStatus: string) => {
    await fetch(`/api/incidents/${incident.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    });
    onUpdate();
  };

  return (
    <div className="px-6 py-4 hover:bg-gray-50">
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
              onChange={(e) => handleStatusChange(e.target.value)}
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
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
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