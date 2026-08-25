import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Calendar, Zap, AlertTriangle, Clock } from 'lucide-react';
import { CorporateCluster } from '../../types/investigation';

interface LifecycleTimelineProps {
  cluster: CorporateCluster;
  onTimeChange?: (timestamp: string) => void;
}

export const LifecycleTimeline: React.FC<LifecycleTimelineProps> = ({ cluster }) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [scrubberProgress, setScrubberProgress] = useState<number>(1.0); // 0.0 to 1.0
  const animationRef = useRef<number | null>(null);

  // Compute cluster time boundaries
  const allTimestamps: number[] = [];
  cluster.companies.forEach((c) => {
    allTimestamps.push(new Date(c.incorporationDate).getTime());
    c.dormancyPeriods.forEach((p) => {
      allTimestamps.push(new Date(p.startDate).getTime());
      allTimestamps.push(new Date(p.endDate).getTime());
    });
    if (c.reactivationDate) {
      allTimestamps.push(new Date(c.reactivationDate).getTime());
    }
  });
  cluster.transactions.forEach((tx) => {
    allTimestamps.push(new Date(tx.timestamp).getTime());
  });

  const minTime = allTimestamps.length > 0 ? Math.min(...allTimestamps) - 30 * 86400000 : Date.now() - 365 * 86400000;
  const maxTime = allTimestamps.length > 0 ? Math.max(...allTimestamps) + 30 * 86400000 : Date.now();
  const totalDurationMs = Math.max(1, maxTime - minTime);

  const currentTimeMs = minTime + scrubberProgress * totalDurationMs;
  const currentDateStr = new Date(currentTimeMs).toISOString().split('T')[0];

  // Automated playback effect
  useEffect(() => {
    if (isPlaying) {
      const step = () => {
        setScrubberProgress((prev) => {
          if (prev >= 1.0) {
            setIsPlaying(false);
            return 1.0;
          }
          return Math.min(1.0, prev + 0.004);
        });
        animationRef.current = requestAnimationFrame(step);
      };
      animationRef.current = requestAnimationFrame(step);
    } else if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isPlaying]);

  const getTimePercent = (dateStr: string): number => {
    const t = new Date(dateStr).getTime();
    return Math.max(0, Math.min(100, ((t - minTime) / totalDurationMs) * 100));
  };

  const reactivationDates = cluster.companies
    .map((c) => c.reactivationDate)
    .filter(Boolean) as string[];

  let reactivationWindowLeft = 0;
  let reactivationWindowWidth = 0;
  if (reactivationDates.length > 1) {
    const times = reactivationDates.map((d) => new Date(d).getTime());
    const minR = Math.min(...times);
    const maxR = Math.max(...times);
    const leftPct = ((minR - minTime) / totalDurationMs) * 100;
    const rightPct = ((maxR - minTime) / totalDurationMs) * 100;
    reactivationWindowLeft = Math.max(0, leftPct);
    reactivationWindowWidth = Math.max(1.5, rightPct - leftPct);
  }

  const handlePlayToggle = () => {
    if (scrubberProgress >= 1.0) {
      setScrubberProgress(0);
    }
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setScrubberProgress(0);
  };

  return (
    <div
      style={{
        background: 'var(--bg-surface)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-md)',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
      }}
    >
      {/* Header & Playback Toolbar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Calendar size={16} color="var(--accent-cyan)" />
          <div>
            <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Synchronized Multi-Track Lifecycle Board
            </div>
            <div style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>
              Chronological entity evolution for {cluster.name}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* Active Date Readout */}
          <div
            style={{
              background: 'var(--bg-primary)',
              border: '1px solid var(--border-default)',
              borderRadius: 'var(--radius-xs)',
              padding: '3px 8px',
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              color: 'var(--accent-cyan)',
              fontWeight: 700,
            }}
          >
            Playhead: {currentDateStr}
          </div>

          {/* Controls */}
          <div style={{ display: 'flex', gap: '4px' }}>
            <button
              onClick={handlePlayToggle}
              className="btn btn-secondary btn-sm"
              style={{ padding: '3px 8px', fontWeight: 600 }}
            >
              {isPlaying ? <Pause size={12} /> : <Play size={12} />}
              <span>{isPlaying ? 'Pause' : 'Play Timeline'}</span>
            </button>
            <button
              onClick={handleReset}
              className="btn btn-secondary btn-sm"
              style={{ padding: '3px 6px' }}
              title="Rewind to start"
            >
              <RotateCcw size={12} />
            </button>
          </div>
        </div>
      </div>

      {/* Scrubber Range Slider */}
      <div style={{ position: 'relative', width: '100%', padding: '0 4px' }}>
        <input
          type="range"
          min={0}
          max={1}
          step={0.001}
          value={scrubberProgress}
          onChange={(e) => setScrubberProgress(parseFloat(e.target.value))}
          style={{
            width: '100%',
            cursor: 'pointer',
            accentColor: 'var(--accent-cyan)',
          }}
        />
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '9px',
            color: 'var(--text-tertiary)',
            fontFamily: 'var(--font-mono)',
            marginTop: '2px',
          }}
        >
          <span>{new Date(minTime).toISOString().split('T')[0]}</span>
          <span style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>Interactive Temporal Axis</span>
          <span>{new Date(maxTime).toISOString().split('T')[0]}</span>
        </div>
      </div>

      {/* Timeline Entity Tracks Container */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          background: 'var(--bg-primary)',
          borderRadius: 'var(--radius-sm)',
          padding: '12px',
          border: '1px solid var(--border-subtle)',
          position: 'relative',
        }}
      >
        {/* Synchronized Reactivation Window Overlay Band */}
        {reactivationDates.length > 1 && cluster.featureVector.reactivationWindowSpanDays > 0 && (
          <div
            style={{
              position: 'absolute',
              left: `calc(170px + (100% - 194px) * ${reactivationWindowLeft / 100})`,
              width: `calc((100% - 194px) * ${reactivationWindowWidth / 100} + 12px)`,
              top: '4px',
              bottom: '4px',
              background: 'rgba(14, 165, 233, 0.08)',
              borderLeft: '1.5px dashed var(--accent-cyan)',
              borderRight: '1.5px dashed var(--accent-cyan)',
              pointerEvents: 'none',
              zIndex: 6,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                background: 'var(--bg-surface-elevated)',
                border: '1px solid var(--accent-cyan)',
                borderRadius: 'var(--radius-xs)',
                padding: '1px 5px',
                fontSize: '8.5px',
                fontWeight: 800,
                fontFamily: 'var(--font-mono)',
                color: 'var(--accent-cyan)',
                whiteSpace: 'nowrap',
                transform: 'translateY(-6px)',
                letterSpacing: '0.04em',
                boxShadow: '0 2px 6px rgba(0,0,0,0.5)',
              }}
            >
              {cluster.featureVector.reactivationWindowSpanDays}-DAY SYNCHRONIZED REACTIVATION WINDOW
            </div>
          </div>
        )}

        {cluster.companies.map((company) => {
          const incLeft = getTimePercent(company.incorporationDate);
          const isIncorporatedYet = currentTimeMs >= new Date(company.incorporationDate).getTime();

          return (
            <div key={company.id} className="timeline-track-lane">
              {/* Entity Label */}
              <div className="timeline-entity-label" title={company.name}>
                <div style={{ fontWeight: 600, color: isIncorporatedYet ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                  {company.name}
                </div>
                <div style={{ fontSize: '9px', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>
                  Inc: {company.incorporationDate}
                </div>
              </div>

              {/* Track Bar Canvas */}
              <div className="timeline-track-canvas">
                {/* Active Lifecycle Bar */}
                {isIncorporatedYet && (
                  <div
                    style={{
                      position: 'absolute',
                      left: `${incLeft}%`,
                      right: 0,
                      top: '6px',
                      bottom: '6px',
                      background: company.status === 'DISSOLVED' ? '#475569' : 'rgba(14, 165, 233, 0.2)',
                      borderTop: '1px solid #0EA5E9',
                      borderBottom: '1px solid #0EA5E9',
                      borderRadius: '2px',
                    }}
                  />
                )}

                {/* Incorporation Dot */}
                <div
                  style={{
                    position: 'absolute',
                    left: `${incLeft}%`,
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: isIncorporatedYet ? '#38BDF8' : '#64748B',
                    border: '1.5px solid #080B11',
                    zIndex: 4,
                  }}
                  title={`Incorporated: ${company.incorporationDate}`}
                />

                {/* Dormancy Interval Blocks */}
                {company.dormancyPeriods.map((period, idx) => {
                  const startLeft = getTimePercent(period.startDate);
                  const endLeft = getTimePercent(period.endDate);
                  const width = Math.max(1, endLeft - startLeft);

                  return (
                    <div
                      key={idx}
                      className="timeline-dormancy-block"
                      style={{
                        left: `${startLeft}%`,
                        width: `${width}%`,
                      }}
                      title={`Dormancy: ${period.durationMonths} mo (${period.startDate} to ${period.endDate})`}
                    />
                  );
                })}

                {/* Reactivation Marker */}
                {company.reactivationDate && (
                  <div
                    className="timeline-reactivation-marker"
                    style={{
                      left: `${getTimePercent(company.reactivationDate)}%`,
                    }}
                    title={`Reactivated: ${company.reactivationDate}`}
                  />
                )}

                {/* Related Transactions on this entity track */}
                {cluster.transactions
                  .filter((tx) => tx.sourceCompanyId === company.id || tx.targetCompanyId === company.id)
                  .map((tx) => {
                    const txLeft = getTimePercent(tx.timestamp);
                    const isTxActive = currentTimeMs >= new Date(tx.timestamp).getTime();

                    return (
                      <div
                        key={tx.id}
                        style={{
                          position: 'absolute',
                          left: `${txLeft}%`,
                          top: '3px',
                          bottom: '3px',
                          width: '3.5px',
                          background: tx.isRoundTripCandidate ? '#F43F5E' : '#10B981',
                          borderRadius: '1px',
                          boxShadow: isTxActive && tx.isRoundTripCandidate ? '0 0 6px #F43F5E' : 'none',
                          zIndex: 5,
                        }}
                        title={`TX: $${(tx.amountUsd / 1000).toFixed(0)}k (${tx.type}) on ${tx.timestamp.split('T')[0]}`}
                      />
                    );
                  })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Temporal Diagnostics Strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '10px',
          padding: '10px 14px',
          background: 'var(--bg-surface-elevated)',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Zap size={14} color="var(--accent-cyan)" />
          <div>
            <div style={{ fontSize: '10px', color: 'var(--text-tertiary)', textTransform: 'uppercase', fontWeight: 600 }}>Reactivation Span</div>
            <div style={{ fontSize: '12px', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
              {cluster.featureVector.reactivationWindowSpanDays > 0
                ? `${cluster.featureVector.reactivationWindowSpanDays} days`
                : 'N/A (Continuous Active)'}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <AlertTriangle size={14} color={cluster.priority === 'HIGH' ? 'var(--risk-high)' : 'var(--risk-low)'} />
          <div>
            <div style={{ fontSize: '10px', color: 'var(--text-tertiary)', textTransform: 'uppercase', fontWeight: 600 }}>Post-Wake Activity Delta</div>
            <div style={{ fontSize: '12px', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
              {cluster.featureVector.postReactivationTxDelayDays < 900
                ? `${cluster.featureVector.postReactivationTxDelayDays} days to first burst`
                : 'Normal commercial schedule'}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Clock size={14} color="var(--accent-indigo)" />
          <div>
            <div style={{ fontSize: '10px', color: 'var(--text-tertiary)', textTransform: 'uppercase', fontWeight: 600 }}>Mean Dormancy Duration</div>
            <div style={{ fontSize: '12px', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
              {cluster.featureVector.meanDormancyDurationDays > 0
                ? `${cluster.featureVector.meanDormancyDurationDays} days`
                : '0 days'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
