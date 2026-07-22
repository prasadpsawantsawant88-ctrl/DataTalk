import { LayoutDashboard, Database, Table, Plus, Settings, HelpCircle } from 'lucide-react';
import { Tab } from '../types';

interface SidebarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  return (
    <aside className="w-[280px] h-screen fixed left-0 top-0 bg-surface-container-low border-r border-outline-variant flex flex-col py-6 z-40 hidden md:flex">
      {/* Brand Header */}
      <div className="px-6 mb-8">
        <h1 className="font-headline-md text-2xl font-bold text-primary">DataTalk</h1>
        <p className="text-on-surface-variant font-label-caps text-xs opacity-70 uppercase tracking-widest mt-1">Enterprise Modern</p>
      </div>

      {/* Connection CTA */}
      <div className="px-6 mb-6">
        <button 
          onClick={() => setActiveTab('datasources')}
          className="w-full bg-secondary text-on-secondary py-3 px-6 rounded flex items-center justify-center gap-2 font-title-sm hover:opacity-90 transition-opacity cursor-pointer"
        >
          <Plus size={20} />
          <span>New Connection</span>
        </button>
      </div>

      {/* Navigation Tabs */}
      <nav className="flex-1 px-2">
        <ul className="space-y-1">
          <li>
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded transition-colors cursor-pointer ${
                activeTab === 'dashboard' 
                  ? 'text-primary font-bold border-r-4 border-primary bg-surface-container-high' 
                  : 'text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              <LayoutDashboard size={20} className={activeTab === 'dashboard' ? 'fill-primary/20' : ''} />
              <span className="font-body-md">Dashboard</span>
            </button>
          </li>
          <li>
            <button 
              onClick={() => setActiveTab('datasources')}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded transition-colors cursor-pointer ${
                activeTab === 'datasources' 
                  ? 'text-primary font-bold border-r-4 border-primary bg-surface-container-high' 
                  : 'text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              <Database size={20} className={activeTab === 'datasources' ? 'fill-primary/20' : ''} />
              <span className="font-body-md">Data Sources</span>
            </button>
          </li>
          <li>
            <button 
              onClick={() => setActiveTab('dataexplorer')}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded transition-colors cursor-pointer ${
                activeTab === 'dataexplorer' 
                  ? 'text-primary font-bold border-r-4 border-primary bg-surface-container-high' 
                  : 'text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              <Table size={20} className={activeTab === 'dataexplorer' ? 'fill-primary/20' : ''} />
              <span className="font-body-md">Data Explorer</span>
            </button>
          </li>
        </ul>
      </nav>

      {/* Footer Tabs */}
      <div className="mt-auto px-2 pt-6 border-t border-outline-variant">
        <ul className="space-y-1">
          <li>
            <button className="w-full flex items-center gap-4 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high transition-colors rounded text-left cursor-pointer">
              <Settings size={20} />
              <span>Settings</span>
            </button>
          </li>
          <li>
            <button className="w-full flex items-center gap-4 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high transition-colors rounded text-left cursor-pointer">
              <HelpCircle size={20} />
              <span>Help</span>
            </button>
          </li>
          <li className="px-4 py-3 mt-2 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-lg shadow-sm border border-outline-variant flex-shrink-0">
              A
            </div>
            <div className="flex flex-col text-left overflow-hidden">
              <span className="text-sm font-bold text-on-surface truncate">Administrator</span>
              <span className="text-[10px] text-on-surface-variant uppercase tracking-wider">Enterprise Tier</span>
            </div>
          </li>
        </ul>
      </div>
    </aside>
  );
}
