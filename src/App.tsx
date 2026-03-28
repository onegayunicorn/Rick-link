/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#E4E3E0] text-[#141414] font-sans">
      <header className="border-b border-[#141414] p-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-tighter">RICK-LINK THERAPEUTICS</h1>
        <nav className="flex gap-4">
          <a href="#overview" className="col-header">Overview</a>
          <a href="#roadmap" className="col-header">Roadmap</a>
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

        <section id="sourcing" className="mb-12">
          <h2 className="text-4xl font-serif italic mb-6">Sourcing Agent Insights</h2>
          <div className="bg-white border border-[#141414]">
            <div className="data-row grid-cols-4 col-header">
              <span>Supplier</span>
              <span>Expertise</span>
              <span>Lead Time</span>
              <span>Status</span>
            </div>
            <div className="data-row grid-cols-4">
              <span className="data-value">Cirtec Medical</span>
              <span>Neural Implants</span>
              <span>8-12 weeks</span>
              <span>Priority</span>
            </div>
            <div className="data-row grid-cols-4">
              <span className="data-value">Thermo Fisher</span>
              <span>Oncology Reagents</span>
              <span>2-4 weeks</span>
              <span>Active</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
