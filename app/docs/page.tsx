import { ArrowLeft, FileText, Users, Shield, Database, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function Documentation() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="flex items-center gap-2 text-blue-600 hover:text-blue-700">
            <ArrowLeft size={20} />
            Back to Dashboard
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">System Documentation</h1>
          <p className="text-gray-600 mb-8">Calgary IT Incident Tracking System v1.0</p>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 p-6 bg-blue-50 rounded-lg">
            <div>
              <div className="text-2xl font-bold text-blue-600">100%</div>
              <div className="text-sm text-gray-600">Issue Tracking</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">Real-time</div>
              <div className="text-sm text-gray-600">Status Updates</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">Full</div>
              <div className="text-sm text-gray-600">Activity Logging</div>
            </div>
          </div>

          {/* Table of Contents */}
          <nav className="mb-8 p-4 bg-gray-50 rounded-lg">
            <h2 className="font-semibold text-gray-900 mb-3">Table of Contents</h2>
            <ul className="space-y-2 text-sm">
              <li><a href="#overview" className="text-blue-600 hover:underline">1. System Overview</a></li>
              <li><a href="#features" className="text-blue-600 hover:underline">2. Key Features</a></li>
              <li><a href="#user-guide" className="text-blue-600 hover:underline">3. User Guide</a></li>
              <li><a href="#workflows" className="text-blue-600 hover:underline">4. Standard Workflows</a></li>
              <li><a href="#technical" className="text-blue-600 hover:underline">5. Technical Architecture</a></li>
              <li><a href="#security" className="text-blue-600 hover:underline">6. Security & Compliance</a></li>
            </ul>
          </nav>

          {/* Content Sections */}
          <section id="overview" className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <FileText className="text-blue-600" />
              1. System Overview
            </h2>
            <p className="text-gray-700 mb-4">
              The Calgary IT Incident Tracking System is a full-stack web application designed to streamline 
              incident management for City of Calgary IT operations. The system provides real-time tracking, 
              collaborative commenting, and comprehensive activity logging to ensure efficient incident resolution 
              and maintain detailed records for audit and compliance purposes.
            </p>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">Purpose</h3>
              <p className="text-gray-700 text-sm">
                To provide IT support teams with a centralized platform for managing incidents from initial 
                report through resolution, while maintaining comprehensive documentation and audit trails.
              </p>
            </div>
          </section>

          <section id="features" className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <CheckCircle className="text-blue-600" />
              2. Key Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FeatureCard 
                title="Incident Management"
                items={[
                  "Create, view, and update incidents",
                  "Priority levels: Low, Medium, High, Critical",
                  "Status tracking: Open, In Progress, Resolved",
                  "Category classification (Hardware, Software, Network, etc.)"
                ]}
              />
              <FeatureCard 
                title="Collaboration"
                items={[
                  "Multi-user commenting system",
                  "Timestamped notes and updates",
                  "Team communication on incidents",
                  "Real-time status synchronization"
                ]}
              />
              <FeatureCard 
                title="Activity Logging"
                items={[
                  "Automatic tracking of all status changes",
                  "Complete audit trail",
                  "Timestamped activity records",
                  "Compliance-ready documentation"
                ]}
              />
              <FeatureCard 
                title="Dashboard Analytics"
                items={[
                  "Real-time incident statistics",
                  "Visual status breakdown",
                  "Quick overview of system health",
                  "Performance metrics at a glance"
                ]}
              />
            </div>
          </section>

          <section id="user-guide" className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Users className="text-blue-600" />
              3. User Guide
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Creating an Incident</h3>
                <ol className="list-decimal list-inside space-y-2 text-gray-700 ml-4">
                  <li>Click the "New Incident" button in the top right corner</li>
                  <li>Fill in the incident details:
                    <ul className="list-disc list-inside ml-6 mt-1 text-sm">
                      <li>Title: Brief description of the issue</li>
                      <li>Description: Detailed explanation of the problem</li>
                      <li>Category: Type of incident (Hardware, Software, Network, etc.)</li>
                      <li>Priority: Severity level (Low to Critical)</li>
                    </ul>
                  </li>
                  <li>Click "Submit" to create the incident</li>
                </ol>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Managing Incidents</h3>
                <ol className="list-decimal list-inside space-y-2 text-gray-700 ml-4">
                  <li>View all incidents on the main dashboard</li>
                  <li>Click on any incident to view detailed information</li>
                  <li>Update status using the dropdown: Open → In Progress → Resolved</li>
                  <li>Add comments to document progress and communicate with team members</li>
                  <li>Review activity log to see complete incident history</li>
                </ol>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Adding Comments</h3>
                <ol className="list-decimal list-inside space-y-2 text-gray-700 ml-4">
                  <li>Click on an incident to open the detail view</li>
                  <li>Navigate to the "Comments" tab</li>
                  <li>Enter your name and comment text</li>
                  <li>Click "Add Comment" to post (timestamped automatically)</li>
                </ol>
              </div>
            </div>
          </section>

          <section id="workflows" className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Standard Workflows</h2>
            
            <div className="space-y-4">
              <WorkflowDiagram 
                title="Typical Incident Lifecycle"
                steps={[
                  { status: "Reported", description: "User submits incident with priority and category" },
                  { status: "Triaged", description: "Support team reviews and assigns appropriate priority" },
                  { status: "In Progress", description: "Technician begins troubleshooting and adds progress notes" },
                  { status: "Testing", description: "Solution implemented and being verified" },
                  { status: "Resolved", description: "Issue confirmed fixed and incident closed" }
                ]}
              />

              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
                <h3 className="font-semibold text-gray-900 mb-2">Best Practices</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                  <li>Update incident status promptly as work progresses</li>
                  <li>Add comments at key milestones (investigation started, solution found, etc.)</li>
                  <li>Use appropriate priority levels to ensure urgent issues get attention</li>
                  <li>Include detailed descriptions to help future troubleshooting</li>
                  <li>Review activity logs periodically for process improvements</li>
                </ul>
              </div>
            </div>
          </section>

          <section id="technical" className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Database className="text-blue-600" />
              5. Technical Architecture
            </h2>
            
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-3">Technology Stack</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-medium text-gray-900">Frontend</p>
                    <ul className="list-disc list-inside text-gray-700 ml-2">
                      <li>Next.js 16 (React framework)</li>
                      <li>TypeScript for type safety</li>
                      <li>Tailwind CSS for styling</li>
                      <li>Lucide React for icons</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Backend</p>
                    <ul className="list-disc list-inside text-gray-700 ml-2">
                      <li>Next.js API Routes</li>
                      <li>SQLite database</li>
                      <li>Better-sqlite3 driver</li>
                      <li>RESTful API design</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-3">Database Schema</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="font-medium text-gray-900">Incidents Table</p>
                    <p className="text-gray-600">Stores core incident information including title, description, status, priority, and timestamps</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Comments Table</p>
                    <p className="text-gray-600">Tracks user comments and notes with author attribution and timestamps</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Activity Log Table</p>
                    <p className="text-gray-600">Maintains comprehensive audit trail of all status changes and system actions</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-3">API Endpoints</h3>
                <div className="space-y-2 text-sm font-mono">
                  <div className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">GET</span>
                    <span className="text-gray-700">/api/incidents - Retrieve all incidents</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">POST</span>
                    <span className="text-gray-700">/api/incidents - Create new incident</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-yellow-600 font-bold">PATCH</span>
                    <span className="text-gray-700">/api/incidents/[id] - Update incident status</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">GET</span>
                    <span className="text-gray-700">/api/incidents/[id]/comments - Get comments</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold">POST</span>
                    <span className="text-gray-700">/api/incidents/[id]/comments - Add comment</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">GET</span>
                    <span className="text-gray-700">/api/incidents/[id]/activity - Get activity log</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="security" className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Shield className="text-blue-600" />
              6. Security & Compliance
            </h2>
            
            <div className="space-y-4">
              <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
                <h3 className="font-semibold text-gray-900 mb-2">Data Security</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                  <li>All data stored locally in SQLite database</li>
                  <li>Prepared statements used to prevent SQL injection</li>
                  <li>Type-safe TypeScript implementation throughout</li>
                  <li>Input validation on all user-submitted data</li>
                </ul>
              </div>

              <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded">
                <h3 className="font-semibold text-gray-900 mb-2">Audit & Compliance</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                  <li>Complete activity logging for all status changes</li>
                  <li>Timestamped records for compliance reporting</li>
                  <li>Immutable audit trail in activity_log table</li>
                  <li>Comment attribution for accountability</li>
                </ul>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Future Enhancements</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                  <li>User authentication and role-based access control</li>
                  <li>Integration with Active Directory for SSO</li>
                  <li>Automated backup and disaster recovery</li>
                  <li>Email notifications for incident updates</li>
                  <li>Advanced reporting and analytics dashboard</li>
                  <li>Integration with existing City systems</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="mt-12 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              Last Updated: February 2026 | Version 1.0
            </p>
            <p className="text-sm text-gray-600 mt-1">
              For questions or support, please contact the IT Support team. (Hashem.Alkadri.Official@gmail.com)
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}

function FeatureCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="bg-gray-50 p-4 rounded-lg">
      <h3 className="font-semibold text-gray-900 mb-3">{title}</h3>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
            <CheckCircle size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function WorkflowDiagram({ title, steps }: { title: string; steps: { status: string; description: string }[] }) {
  return (
    <div className="bg-gray-50 p-4 rounded-lg">
      <h3 className="font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="space-y-3">
        {steps.map((step, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0">
              {i + 1}
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-900">{step.status}</p>
              <p className="text-sm text-gray-600">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}