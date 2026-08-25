import React, { useState, useMemo } from 'react';
import { Header } from './components/layout/Header';
import { Sidebar, NavTabId } from './components/layout/Sidebar';
import { OverviewPage } from './pages/OverviewPage';
import { WorkspacePage } from './pages/WorkspacePage';
import { NetworkPage } from './pages/NetworkPage';
import { TimelinePage } from './pages/TimelinePage';
import { ModelInsightsPage } from './pages/ModelInsightsPage';
import { ComparisonPage } from './pages/ComparisonPage';
import { ReportPage } from './pages/ReportPage';
import { JudgeDemoTourModal } from './components/common/JudgeDemoTourModal';
import { BENCHMARK_CLUSTERS } from './data/benchmarkClusters';
import { IsolationForest } from './services/ml/isolationForest';
import { extractClusterFeatures, featureVectorToArray } from './services/ml/featureExtractor';
import { generateAnomalyExplanation } from './services/ml/explainability';
import { CorporateCluster } from './types/investigation';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavTabId>('overview');
  const [selectedClusterId, setSelectedClusterId] = useState<string>('cluster-chimera');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isJudgeTourOpen, setIsJudgeTourOpen] = useState<boolean>(false);

  // Initialize and run deterministic in-browser ML model on benchmark clusters
  const processedClusters: CorporateCluster[] = useMemo(() => {
    const featureMatrix = BENCHMARK_CLUSTERS.map((c) =>
      featureVectorToArray(extractClusterFeatures(c))
    );

    const model = new IsolationForest({ numTrees: 100, subSampleSize: 16, seed: 42 });
    model.fit(featureMatrix);

    return BENCHMARK_CLUSTERS.map((c) => {
      const vector = extractClusterFeatures(c);
      const explanation = generateAnomalyExplanation(c, model);
      return {
        ...c,
        featureVector: vector,
        anomalyScore: explanation.rawAnomalyScore,
        priority: explanation.priority,
        explanation,
      };
    });
  }, []);

  // Filter clusters by live search query if provided
  const filteredClusters = useMemo(() => {
    if (!searchQuery.trim()) return processedClusters;
    const q = searchQuery.toLowerCase();
    return processedClusters.filter((c) => {
      return (
        c.name.toLowerCase().includes(q) ||
        c.codeName.toLowerCase().includes(q) ||
        c.companies.some((comp) => comp.name.toLowerCase().includes(q) || comp.registrationNumber.toLowerCase().includes(q)) ||
        c.directors.some((d) => d.name.toLowerCase().includes(q)) ||
        c.addresses.some((a) => a.fullAddress.toLowerCase().includes(q))
      );
    });
  }, [processedClusters, searchQuery]);

  const selectedCluster =
    processedClusters.find((c) => c.id === selectedClusterId) || processedClusters[0];

  const highPriorityCount = processedClusters.filter((c) => c.priority === 'HIGH').length;

  return (
    <div className="app-container">
      {/* Global Application Header */}
      <Header
        clusters={processedClusters}
        selectedClusterId={selectedClusterId}
        onSelectCluster={(id) => setSelectedClusterId(id)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onStartJudgeDemo={() => setIsJudgeTourOpen(true)}
      />

      {/* Main Workspace Layout */}
      <div className="app-main-layout">
        {/* Left Navigation Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          highPriorityCount={highPriorityCount}
        />

        {/* Dynamic Main Viewport */}
        <main className="main-viewport">
          {activeTab === 'overview' && (
            <OverviewPage
              clusters={filteredClusters}
              onSelectCluster={(id) => {
                setSelectedClusterId(id);
                setActiveTab('workspace');
              }}
              onNavigate={setActiveTab}
              onStartJudgeDemo={() => setIsJudgeTourOpen(true)}
            />
          )}

          {activeTab === 'workspace' && (
            <WorkspacePage
              clusters={processedClusters}
              selectedCluster={selectedCluster}
              onSelectCluster={setSelectedClusterId}
              onNavigate={setActiveTab}
            />
          )}

          {activeTab === 'network' && (
            <NetworkPage
              clusters={processedClusters}
              selectedCluster={selectedCluster}
              onSelectCluster={setSelectedClusterId}
            />
          )}

          {activeTab === 'timeline' && (
            <TimelinePage
              selectedCluster={selectedCluster}
              clusters={processedClusters}
              onSelectCluster={setSelectedClusterId}
            />
          )}

          {activeTab === 'insights' && (
            <ModelInsightsPage clusters={processedClusters} />
          )}

          {activeTab === 'comparison' && (
            <ComparisonPage clusters={processedClusters} />
          )}

          {activeTab === 'report' && (
            <ReportPage
              selectedCluster={selectedCluster}
              clusters={processedClusters}
              onSelectCluster={setSelectedClusterId}
            />
          )}
        </main>
      </div>

      {/* 9-Step Guided Judge Tour Modal */}
      <JudgeDemoTourModal
        isOpen={isJudgeTourOpen}
        onClose={() => setIsJudgeTourOpen(false)}
        onNavigate={setActiveTab}
        onSelectCluster={setSelectedClusterId}
      />
    </div>
  );
};
