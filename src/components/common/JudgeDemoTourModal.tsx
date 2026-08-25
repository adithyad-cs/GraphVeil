import React, { useState } from 'react';
import { Sparkles, ArrowRight, ArrowLeft, Check, X, ShieldAlert, Cpu, Network, CalendarClock, GitCompare, FileText } from 'lucide-react';
import confetti from 'canvas-confetti';
import { NavTabId } from '../layout/Sidebar';

interface JudgeDemoTourModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tab: NavTabId) => void;
  onSelectCluster: (clusterId: string) => void;
}

interface TourStep {
  stepNumber: number;
  title: string;
  targetTab: NavTabId;
  targetClusterId?: string;
  icon: React.ReactNode;
  content: string;
  keyTakeaway: string;
}

export const JudgeDemoTourModal: React.FC<JudgeDemoTourModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onSelectCluster,
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);

  const steps: TourStep[] = [
    {
      stepNumber: 1,
      title: '1. Executive Overview & Problem Context',
      targetTab: 'overview',
      icon: <Sparkles size={16} color="var(--accent-cyan)" />,
      content:
        'Shell company networks avoid detection by spreading activity across different entities and across time. When examined individually, each company looks harmless. GraphVeil fuses RELATIONSHIPS + LIFECYCLE + TRANSACTIONS to detect coordinated corporate anomalies.',
      keyTakeaway: 'Individual audits miss temporal coordination; GraphVeil analyzes the whole lifecycle.',
    },
    {
      stepNumber: 2,
      title: '2. Prioritizing Anomalies (Project Chimera)',
      targetTab: 'workspace',
      targetClusterId: 'cluster-chimera',
      icon: <ShieldAlert size={16} color="var(--risk-moderate)" />,
      content:
        'The system automatically scores connected clusters. Project Chimera is flagged for Investigation Review (Model Anomaly Score: 45/100, Priority: MODERATE).',
      keyTakeaway: 'Zero manual rule hardcoding; scores are driven by multi-dimensional outlier isolation.',
    },
    {
      stepNumber: 3,
      title: '3. Inspecting Relationship Topology',
      targetTab: 'network',
      targetClusterId: 'cluster-chimera',
      icon: <Network size={16} color="var(--entity-company)" />,
      content:
        'In the Network Explorer, note how 4 separate companies converge on a single virtual mailbox address (Suite 402, 120 Robinson Rd) and share a nominee director (Nikolai Borislav) with 14 active filings.',
      keyTakeaway: 'Bipartite graph topology reveals hidden central hubs and officer reuse.',
    },
    {
      stepNumber: 4,
      title: '4. Lifecycle Timeline: Prolonged Dormancy',
      targetTab: 'timeline',
      targetClusterId: 'cluster-chimera',
      icon: <CalendarClock size={16} color="var(--accent-cyan)" />,
      content:
        'All 4 entities were incorporated between 2021 and 2022, followed by over 600 days of complete operational dormancy (shown as hatched grey bars on the timeline lanes).',
      keyTakeaway: 'Dormancy is a signature trait of aged shelf-company stockpiling.',
    },
    {
      stepNumber: 5,
      title: '5. Synchronized Awakening Window',
      targetTab: 'timeline',
      targetClusterId: 'cluster-chimera',
      icon: <CalendarClock size={16} color="var(--risk-high)" />,
      content:
        'All 4 entities suddenly woke from dormancy within a narrow 18-day window between Jan 12 and Jan 30, 2024. In the general corporate registry, the probability of 4 disconnected companies waking synchronously is < 0.1%.',
      keyTakeaway: 'Temporal synchronicity index = 94% (in the 99th percentile across registry baseline).',
    },
    {
      stepNumber: 6,
      title: '6. Rapid Transaction Burst & Round-Tripping',
      targetTab: 'workspace',
      targetClusterId: 'cluster-chimera',
      icon: <ArrowRight size={16} color="var(--entity-transaction)" />,
      content:
        'Just 5 days after the final entity awakened, $5.44M in cross-border capital began flowing through the network in a closed circular loop (89% round-trip ratio) within 8 days.',
      keyTakeaway: 'Timing + Circular topology indicates artificial volume inflation or layering.',
    },
    {
      stepNumber: 7,
      title: '7. Explainable ML: Tree-Path Feature Attribution',
      targetTab: 'insights',
      targetClusterId: 'cluster-chimera',
      icon: <Cpu size={16} color="var(--accent-indigo)" />,
      content:
        'GraphVeil does not output a mysterious black-box score. The Isolation Forest reveals that +34.2% of the anomaly score came from Reactivation Synchronicity, +28.6% from Circular Flow, and +20.4% from Virtual Mailbox density.',
      keyTakeaway: 'Factual Observations are strictly separated from Analytical Interpretations.',
    },
    {
      stepNumber: 8,
      title: '8. Hard-Negative Benchmark: Legitimate Groups',
      targetTab: 'comparison',
      targetClusterId: 'cluster-apex',
      icon: <GitCompare size={16} color="var(--risk-low)" />,
      content:
        'GraphVeil does NOT flag every connected company. In the comparison tool, Apex Retail Holdings also shares directors and an HQ address, but is classified as LOW priority (43/100) due to 12 years of continuous operation, physical HQ, and linear dividend flows.',
      keyTakeaway: 'CONNECTED ≠ SUSPICIOUS and TEMPORAL SIMILARITY ≠ FRAUD.',
    },
    {
      stepNumber: 9,
      title: '9. Actionable Case Dossier & Export',
      targetTab: 'report',
      targetClusterId: 'cluster-chimera',
      icon: <FileText size={16} color="var(--accent-cyan)" />,
      content:
        'The investigator generates a formal Case Dossier complete with evidence ledgers, entity lists, analyst notes, and compliance safeguards ready for presentation to legal and AML committees.',
      keyTakeaway: 'Production-ready investigative workflow with built-in ethical safeguards.',
    },
  ];

  if (!isOpen) return null;

  const currentStep = steps[currentStepIndex];
  const isFirst = currentStepIndex === 0;
  const isLast = currentStepIndex === steps.length - 1;

  const handleNext = () => {
    if (!isLast) {
      const nextIdx = currentStepIndex + 1;
      setCurrentStepIndex(nextIdx);
      const nextStep = steps[nextIdx];
      onNavigate(nextStep.targetTab);
      if (nextStep.targetClusterId) {
        onSelectCluster(nextStep.targetClusterId);
      }
    } else {
      // Confetti celebration
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {
        // graceful fallback
      }
      onClose();
    }
  };

  const handlePrev = () => {
    if (!isFirst) {
      const prevIdx = currentStepIndex - 1;
      setCurrentStepIndex(prevIdx);
      const prevStep = steps[prevIdx];
      onNavigate(prevStep.targetTab);
      if (prevStep.targetClusterId) {
        onSelectCluster(prevStep.targetClusterId);
      }
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(5, 8, 13, 0.85)',
        backdropFilter: 'blur(6px)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      <div
        style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-default)',
          borderRadius: 'var(--radius-lg)',
          width: '100%',
          maxWidth: '600px',
          boxShadow: 'var(--shadow-panel)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Modal Header */}
        <div
          style={{
            padding: '16px 20px',
            background: 'var(--bg-surface-elevated)',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '28px',
                height: '28px',
                borderRadius: 'var(--radius-xs)',
                background: 'var(--bg-primary)',
                border: '1px solid var(--accent-cyan)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {currentStep.icon}
            </div>
            <div>
              <div style={{ fontSize: '9px', color: 'var(--accent-cyan)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'var(--font-mono)' }}>
                Judge Walkthrough • Step {currentStep.stepNumber} of 9
              </div>
              <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>
                {currentStep.title}
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              padding: '4px',
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Modal Body */}
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ fontSize: '12px', color: 'var(--text-primary)', lineHeight: 1.6 }}>
            {currentStep.content}
          </div>

          {/* Key Takeaway Banner */}
          <div
            style={{
              background: 'var(--accent-cyan-bg)',
              borderLeft: '3px solid var(--accent-cyan)',
              padding: '10px 14px',
              borderRadius: 'var(--radius-xs)',
              fontSize: '11px',
              color: 'var(--text-primary)',
            }}
          >
            <span style={{ fontWeight: 700, color: 'var(--accent-cyan)', marginRight: '6px', textTransform: 'uppercase', fontSize: '10px', letterSpacing: '0.05em' }}>
              Judge Insight:
            </span>
            <span>{currentStep.keyTakeaway}</span>
          </div>

          {/* Step Progress Bar */}
          <div style={{ display: 'flex', gap: '3px', marginTop: '6px' }}>
            {steps.map((_, idx) => (
              <div
                key={idx}
                style={{
                  flex: 1,
                  height: '3px',
                  borderRadius: '2px',
                  background:
                    idx === currentStepIndex
                      ? 'var(--accent-cyan)'
                      : idx < currentStepIndex
                      ? 'var(--accent-indigo)'
                      : 'var(--border-default)',
                  transition: 'all 0.2s ease',
                }}
              />
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div
          style={{
            padding: '12px 20px',
            background: 'var(--bg-primary)',
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <button
            onClick={handlePrev}
            disabled={isFirst}
            className="btn btn-secondary btn-sm"
            style={{ opacity: isFirst ? 0.3 : 1, cursor: isFirst ? 'not-allowed' : 'pointer' }}
          >
            <ArrowLeft size={13} />
            <span>Previous</span>
          </button>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={onClose} className="btn btn-secondary btn-sm">
              Exit Tour
            </button>
            <button onClick={handleNext} className="btn btn-primary btn-sm" style={{ fontWeight: 600 }}>
              <span>{isLast ? 'Complete Demo Walkthrough' : 'Next Step'}</span>
              {isLast ? <Check size={13} /> : <ArrowRight size={13} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
