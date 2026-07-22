import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { Dashboard } from './screens/Dashboard';
import { DataSources } from './screens/DataSources';
import { DataExplorer } from './screens/DataExplorer';
import { Tab } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dataexplorer');

  return (
    <div className="bg-background min-h-screen flex text-on-background font-body-md overflow-hidden">
      {/* Sidebar - fixed width */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Main Content Wrapper - margins to account for sidebar */}
      <div className="flex-1 flex flex-col md:ml-[280px] h-screen overflow-hidden">
        {/* Sticky Topbar */}
        <Topbar />
        
        {/* Scrollable Main Canvas */}
        <main className="flex-1 overflow-y-auto custom-scrollbar bg-background">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'datasources' && <DataSources />}
          {activeTab === 'dataexplorer' && <DataExplorer />}
        </main>
      </div>
    </div>
  );
}
