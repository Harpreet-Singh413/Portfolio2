import React from 'react';
import type { SystemFlowStep } from '../../data/projects';
import { ArrowRight, Server, Shield, Database, Globe, Cpu } from 'lucide-react';

interface SystemSketchProps {
  steps: SystemFlowStep[];
}

export const SystemSketch: React.FC<SystemSketchProps> = ({ steps }) => {
  const getRoleIcon = (role: SystemFlowStep['role']) => {
    switch (role) {
      case 'client':
        return <Globe className="w-3.5 h-3.5 text-dossier-accent shrink-0" />;
      case 'gateway':
        return <Shield className="w-3.5 h-3.5 text-dossier-accent shrink-0" />;
      case 'service':
        return <Cpu className="w-3.5 h-3.5 text-dossier-accent shrink-0" />;
      case 'storage':
        return <Database className="w-3.5 h-3.5 text-dossier-accent shrink-0" />;
      case 'external':
        return <Server className="w-3.5 h-3.5 text-dossier-accent shrink-0" />;
    }
  };

  return (
    <div className="w-full bg-dossier-bg border border-dossier-border p-4 sm:p-5">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-dossier-border-subtle font-mono text-[11px] text-dossier-muted uppercase">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-dossier-accent animate-pulse" />
          VERIFIABLE ARCHITECTURAL DATA FLOW
        </span>
        <span className="hidden sm:inline">REST / HTTP / SQL PIPELINE</span>
      </div>

      {/* Responsive Flow Pipeline with uniform height boxes */}
      <div className="flex flex-col md:flex-row md:items-stretch md:justify-between gap-3 overflow-x-auto py-2">
        {steps.map((step, idx) => (
          <React.Fragment key={step.label}>
            {/* Uniform Step Block with Micro-interaction */}
            <div className="flex-1 min-w-[170px] bg-dossier-surface border border-dossier-border-subtle hover:border-dossier-accent/50 hover:bg-dossier-surface-elevated/70 p-3.5 flex flex-col justify-between min-h-[96px] space-y-2 transition-all duration-200">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-dossier-muted uppercase tracking-wider">
                  [{step.role}]
                </span>
                {getRoleIcon(step.role)}
              </div>
              <div>
                <div className="font-mono text-xs font-semibold text-dossier-primary">
                  {step.label}
                </div>
                <div className="font-mono text-[11px] text-dossier-secondary leading-snug mt-0.5">
                  {step.subtext}
                </div>
              </div>
            </div>

            {/* Connecting Connector Arrow with Staggered Signal Animation */}
            {idx < steps.length - 1 && (
              <div className="hidden md:flex items-center justify-center shrink-0 text-dossier-muted self-center relative px-1">
                <ArrowRight className="w-4 h-4 text-dossier-border transition-colors" />
                <span 
                  className="absolute w-1 h-1 rounded-full bg-dossier-accent/80 animate-ping pointer-events-none"
                  style={{ animationDuration: '2.5s', animationDelay: `${idx * 600}ms` }}
                />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
