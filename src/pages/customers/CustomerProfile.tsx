import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ProfileCard } from '../../components/ui/ProfileCard';
import { Card, CardContent } from '../../components/ui/Card';
import { mockActivityTimeline } from '../../data/mockData';
import { useStore } from '../../store';

export function CustomerProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const { customers } = useStore();

  const customer = customers.find(c => c.id === Number(id)) || customers[0];

  return (
    <div className="p-6 sm:p-8 max-w-5xl mx-auto space-y-6 font-sans">
      <button onClick={() => navigate(-1)} className="flex items-center text-sm font-semibold text-gray-500 hover:text-primary-600 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-1" /> Back to Customers
      </button>

      <ProfileCard 
        name={customer.name}
        company={customer.company}
        email={customer.email}
        phone={customer.phone}
        status={customer.status}
        avatar={customer.avatar}
      />

      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8 overflow-x-auto">
          {['overview', 'activity', 'tasks'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`
                whitespace-nowrap py-4 px-1 border-b-2 font-bold text-sm capitalize transition-colors
                ${activeTab === tab 
                  ? 'border-primary-500 text-primary-600' 
                  : 'border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300'
                }
              `}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-6">
        {activeTab === 'overview' && (
          <Card>
            <CardContent className="p-6 sm:p-8">
              <h3 className="text-lg font-bold text-gray-900 mb-6 pb-2 border-b border-gray-100">Customer Overview</h3>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-8">
                <div>
                  <dt className="text-sm font-semibold text-gray-500">Industry</dt>
                  <dd className="mt-1.5 text-sm font-bold text-gray-900">{customer.industry}</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-gray-500">Assigned Rep</dt>
                  <dd className="mt-1.5 text-sm font-bold text-gray-900">{customer.assignedRep}</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-gray-500">Email address</dt>
                  <dd className="mt-1.5 text-sm font-bold text-gray-900">{customer.email}</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-gray-500">Phone number</dt>
                  <dd className="mt-1.5 text-sm font-bold text-gray-900">{customer.phone}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-sm font-semibold text-gray-500">Internal Notes</dt>
                  <dd className="mt-1.5 text-sm font-medium text-gray-800 leading-relaxed">
                    Premium client. Interested in expanding their enterprise license in Q4. Keep a close relationship.
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        )}

        {activeTab === 'activity' && (
          <Card>
            <CardContent className="p-6 sm:p-8">
              <h3 className="text-lg font-bold text-gray-900 mb-8 pb-2 border-b border-gray-100">Activity Timeline</h3>
              <div className="space-y-8">
                {mockActivityTimeline.map((item) => (
                  <div key={item.id} className="relative pl-6 sm:pl-8 border-l-2 border-gray-100 last:border-0 pb-8 last:pb-0">
                    <div className="absolute w-4 h-4 bg-primary-100 rounded-full border-2 border-primary-500 -left-[9px] top-1"></div>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1.5">
                      <h4 className="text-sm font-bold text-gray-900">{item.title}</h4>
                      <span className="text-xs font-semibold text-gray-500 mt-1 sm:mt-0 bg-gray-100 px-2 py-1 rounded-md">{item.date} at {item.time}</span>
                    </div>
                    <p className="text-sm font-medium text-gray-600 mt-2">{item.description}</p>
                    <p className="text-xs font-bold text-gray-400 mt-3 flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-full bg-gray-200 inline-block"></span>
                      By {item.user}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'tasks' && (
          <Card>
            <CardContent className="p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6 pb-2 border-b border-gray-100">
                <h3 className="text-lg font-bold text-gray-900">Open Tasks</h3>
                <button className="text-sm font-bold text-primary-600 hover:text-primary-700 hover:underline">Add Task</button>
              </div>
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <div key={i} className="flex items-start gap-3 p-4 border border-gray-200 rounded-xl hover:border-primary-200 hover:bg-primary-50/30 transition-colors shadow-sm">
                    <input type="checkbox" className="mt-1 w-4 h-4 text-primary-600 rounded border-gray-300 focus:ring-primary-500 cursor-pointer" />
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">Follow up on Q4 renewal proposal</h4>
                      <p className="text-xs text-gray-500 font-semibold mt-1.5">
                        <span className={`px-2 py-0.5 rounded-md ${i === 1 ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>Due {i === 1 ? 'Today' : 'Tomorrow'}</span>
                        <span className="mx-2">•</span> 
                        Assigned to {customer.assignedRep}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
