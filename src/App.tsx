/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const financialData = [
  { year: '2026', revenue: 0, expenses: 10 },
  { year: '2027', revenue: 2, expenses: 15 },
  { year: '2028', revenue: 10, expenses: 20 },
  { year: '2029', revenue: 50, expenses: 30 },
  { year: '2030', revenue: 150, expenses: 40 },
];

const modules = [
  { name: 'Cancer Destroyer', progress: 80 },
  { name: 'Disability Solver', progress: 60 },
  { name: 'Neural Twins', progress: 40 },
  { name: 'Dreamwalker', progress: 20 },
  { name: 'Neuroshield', progress: 10 },
  { name: 'Synapse Saver', progress: 5 },
  { name: 'Cerebrox', progress: 5 },
  { name: 'Axon Navigator', progress: 5 },
];

const regulatoryMilestones = [
  { year: '2026', event: 'Pre-IND Meeting' },
  { year: '2026', event: 'IND Submission' },
  { year: '2027', event: 'Phase 1 Clinical Trials' },
  { year: '2028', event: 'Phase 2 Clinical Trials' },
  { year: '2029', event: 'Phase 3 Clinical Trials' },
  { year: '2030', event: 'NDA Submission' },
  { year: '2031', event: 'FDA Approval' },
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#E4E3E0] text-[#141414] font-sans">
      <header className="border-b border-[#141414] p-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-tighter">RICK-LINK THERAPEUTICS</h1>
        <nav className="flex gap-4">
          <a href="#overview" className="col-header">Overview</a>
          <a href="#financials" className="col-header">Financials</a>
          <a href="#modules" className="col-header">Modules</a>
          <a href="#regulatory" className="col-header">Regulatory</a>
          <a href="#sourcing" className="col-header">Sourcing</a>
        </nav>
      </header>

      <main className="p-6">
        <section id="overview" className="mb-12">
          <h2 className="text-4xl font-serif italic mb-6">Integrated Therapeutic Platform</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 border border-[#141414]">
              <h3 className="col-header">Core Innovation</h3>
              <p className="mt-2">Neural-Quantum Bridge (NQB): Proprietary mechanism for cellular-level targeting and neural regeneration.</p>
            </div>
            <div className="bg-white p-6 border border-[#141414]">
              <h3 className="col-header">Status</h3>
              <p className="mt-2">Proof-of-concept complete, transitioning to IND-enabling studies.</p>
            </div>
          </div>
        </section>

        <section id="financials" className="mb-12">
          <h2 className="text-4xl font-serif italic mb-6">Financial Dashboard ($M)</h2>
          <div className="bg-white p-6 border border-[#141414] h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={financialData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="revenue" stroke="#141414" />
                <Line type="monotone" dataKey="expenses" stroke="#888" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section id="modules" className="mb-12">
          <h2 className="text-4xl font-serif italic mb-6">Module Tracker</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {modules.map((m) => (
              <div key={m.name} className="bg-white p-4 border border-[#141414]">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold">{m.name}</h3>
                  <span className="col-header">{m.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 h-2">
                  <div className="bg-[#141414] h-2" style={{ width: `${m.progress}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="regulatory" className="mb-12">
          <h2 className="text-4xl font-serif italic mb-6">Regulatory Timeline</h2>
          <div className="bg-white p-6 border border-[#141414]">
            {regulatoryMilestones.map((m, i) => (
              <div key={m.event} className="flex gap-4 mb-4">
                <span className="font-mono text-gray-500">{m.year}</span>
                <span className="font-bold">{m.event}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="sourcing" className="mb-12">
          <h2 className="text-4xl font-serif italic mb-6">Supplier Portal</h2>
          <div className="bg-white border border-[#141414]">
            <div className="data-row grid-cols-4 col-header">
              <span>Supplier</span>
              <span>Action</span>
              <span>Lead Time</span>
              <span>Status</span>
            </div>
            <div className="data-row grid-cols-4">
              <span className="data-value">Cirtec Medical</span>
              <a href="#" className="underline">Request RFQ</a>
              <span>8-12 weeks</span>
              <span>Priority</span>
            </div>
            <div className="data-row grid-cols-4">
              <span className="data-value">Thermo Fisher</span>
              <a href="#" className="underline">Request RFQ</a>
              <span>2-4 weeks</span>
              <span>Active</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
