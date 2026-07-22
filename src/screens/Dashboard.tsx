import { Cable, FileText, Database, CloudOff, ArrowRight, Sparkles, ChevronRight, Zap, ShieldCheck } from 'lucide-react';

export function Dashboard() {
  return (
    <div className="p-8 max-w-7xl mx-auto pb-20 animate-in fade-in duration-300">
      {/* Dashboard Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <span className="text-secondary font-label-caps text-xs uppercase tracking-widest font-semibold">System Overview</span>
          <h2 className="font-display-lg text-4xl font-bold mt-1 text-on-surface">Data Ecosystem</h2>
        </div>
        <div className="flex gap-2">
          <div className="px-4 py-2 bg-surface-container border border-outline-variant flex items-center gap-2 rounded">
            <span className="w-2 h-2 bg-secondary rounded-full animate-pulse"></span>
            <span className="text-sm font-medium text-on-secondary-container tracking-wide">Engine Active</span>
          </div>
          <div className="px-4 py-2 bg-surface-container-lowest border border-outline-variant text-sm text-on-surface-variant rounded">
            Last sync: 2m ago
          </div>
        </div>
      </div>

      {/* Key Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-surface-container-lowest border border-outline-variant p-6 flex flex-col relative group overflow-hidden rounded-lg hover:border-outline transition-colors shadow-sm">
          <div className="absolute bottom-0 left-0 w-full h-1 bg-secondary opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <span className="text-on-surface-variant font-label-caps text-xs uppercase font-semibold">Total Records Scanned</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display-lg text-4xl font-bold text-primary">482.1M</span>
            <span className="text-secondary text-sm font-bold">+12.4%</span>
          </div>
          <span className="text-[11px] text-outline mt-2">Compared to previous 24h</span>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant p-6 flex flex-col relative group overflow-hidden rounded-lg hover:border-outline transition-colors shadow-sm">
          <div className="absolute bottom-0 left-0 w-full h-1 bg-secondary opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <span className="text-on-surface-variant font-label-caps text-xs uppercase font-semibold">Successful Queries</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display-lg text-4xl font-bold text-primary">12,840</span>
            <span className="text-secondary text-sm font-bold">99.8%</span>
          </div>
          <span className="text-[11px] text-outline mt-2">Rate consistent with baseline</span>
        </div>
        <div className="bg-surface-container-lowest border border-outline-variant p-6 flex flex-col relative group overflow-hidden rounded-lg hover:border-outline transition-colors shadow-sm">
          <div className="absolute bottom-0 left-0 w-full h-1 bg-error opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <span className="text-on-surface-variant font-label-caps text-xs uppercase font-semibold">Avg. Latency</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display-lg text-4xl font-bold text-primary">142ms</span>
            <span className="text-error text-sm font-bold">+4ms</span>
          </div>
          <span className="text-[11px] text-outline mt-2">Processing via US-East-1</span>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Connection Status (Left Column) */}
        <div className="col-span-1 md:col-span-12 xl:col-span-4 space-y-6">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden shadow-sm">
            <div className="p-4 border-b border-outline-variant flex justify-between items-center bg-surface-container-low/30">
              <h3 className="font-title-sm text-lg font-semibold">Connection Status</h3>
              <Cable size={18} className="text-outline" />
            </div>
            <div className="p-4 space-y-3">
              {/* Active Local Data Source 1 */}
              <div className="flex items-center justify-between p-3 border border-outline-variant bg-surface-container-lowest rounded hover:bg-surface-container-low/30 transition-colors">
                <div className="flex items-center gap-4">
                  <FileText size={24} className="text-secondary" />
                  <div>
                    <p className="font-body-md text-sm font-bold">sales_2023.csv</p>
                    <p className="text-[11px] text-outline uppercase tracking-wider">4.2 GB &bull; Local Storage</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 bg-secondary-container/30 px-2 py-1 rounded">
                  <span className="w-1.5 h-1.5 bg-secondary rounded-full"></span>
                  <span className="text-[10px] font-bold text-secondary uppercase">Active</span>
                </div>
              </div>
              {/* Active Local Data Source 2 */}
              <div className="flex items-center justify-between p-3 border border-outline-variant bg-surface-container-lowest rounded hover:bg-surface-container-low/30 transition-colors">
                <div className="flex items-center gap-4">
                  <Database size={24} className="text-secondary" />
                  <div>
                    <p className="font-body-md text-sm font-bold">customer_db.sqlite</p>
                    <p className="text-[11px] text-outline uppercase tracking-wider">840 MB &bull; SQLite 3</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 bg-secondary-container/30 px-2 py-1 rounded">
                  <span className="w-1.5 h-1.5 bg-secondary rounded-full"></span>
                  <span className="text-[10px] font-bold text-secondary uppercase">Active</span>
                </div>
              </div>
              {/* Secondary/Warning Connection */}
              <div className="flex items-center justify-between p-3 border border-outline-variant bg-surface-container-lowest opacity-80 rounded hover:opacity-100 transition-opacity">
                <div className="flex items-center gap-4">
                  <CloudOff size={24} className="text-outline" />
                  <div>
                    <p className="font-body-md text-sm font-bold">marketing_logs.json</p>
                    <p className="text-[11px] text-outline uppercase tracking-wider">Remote API &bull; Timeout</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 bg-error-container/30 px-2 py-1 rounded">
                  <span className="w-1.5 h-1.5 bg-error rounded-full"></span>
                  <span className="text-[10px] font-bold text-error uppercase">Offline</span>
                </div>
              </div>
            </div>
            <div className="p-3 bg-surface-container-low/20 border-t border-outline-variant">
              <button className="w-full text-center py-2 text-sm font-bold text-on-surface-variant hover:text-primary transition-colors cursor-pointer rounded hover:bg-surface-container/50">
                Manage All Connections
              </button>
            </div>
          </div>

          {/* Quick Queries */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden shadow-sm">
            <div className="p-4 border-b border-outline-variant bg-surface-container-low/30">
              <h3 className="font-title-sm text-lg font-semibold">Quick Queries</h3>
            </div>
            <div className="p-4 grid grid-cols-1 gap-3">
              {['Show me revenue by region', 'List top 10 customers', 'Inventory trend for Q4'].map((query, i) => (
                <button key={i} className="text-left p-3.5 border border-outline-variant hover:border-secondary hover:bg-surface-container-low transition-all group flex items-center justify-between rounded shadow-sm">
                  <span className="text-sm font-medium">{query}</span>
                  <ArrowRight size={18} className="text-outline group-hover:text-secondary opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity (Right Column) */}
        <div className="col-span-1 md:col-span-12 xl:col-span-8">
          <div className="bg-surface-container-lowest border border-outline-variant h-full flex flex-col rounded-lg overflow-hidden shadow-sm">
            <div className="p-4 border-b border-outline-variant flex justify-between items-center bg-surface-container-low/30">
              <h3 className="font-title-sm text-lg font-semibold">Recent Activity</h3>
              <div className="flex items-center gap-3">
                <button className="text-[11px] font-bold uppercase text-outline hover:text-primary cursor-pointer tracking-wider">Download Logs</button>
                <div className="w-[1px] h-3 bg-outline-variant"></div>
                <button className="text-[11px] font-bold uppercase text-outline hover:text-primary cursor-pointer tracking-wider">Clear</button>
              </div>
            </div>
            
            {/* Activity Feed Table */}
            <div className="flex-1 overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-surface border-b border-outline-variant">
                    <th className="px-6 py-4 font-label-caps text-xs font-bold text-on-surface-variant uppercase tracking-widest">Natural Language Query</th>
                    <th className="px-6 py-4 font-label-caps text-xs font-bold text-on-surface-variant uppercase tracking-widest">SQL Translation</th>
                    <th className="px-6 py-4 font-label-caps text-xs font-bold text-on-surface-variant uppercase tracking-widest text-right">Execution</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/30">
                  <tr className="hover:bg-secondary/5 transition-colors group">
                    <td className="px-6 py-5 align-top">
                      <div className="flex items-start gap-4">
                        <div className="bg-surface-container p-2 rounded-lg mt-0.5">
                          <Sparkles size={16} className="text-secondary" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-on-surface leading-relaxed">"What was our total revenue last month?"</p>
                          <p className="text-[11px] text-outline mt-1.5 uppercase tracking-wider font-medium">Oct 12, 14:22 &bull; User: J. Doe</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5 align-top">
                      <div className="font-code-sm text-[13px] bg-surface-container-low p-4 border border-outline-variant/50 text-on-surface-variant rounded">
                        <span className="text-tertiary-container font-bold">SELECT</span> SUM(price) <span className="text-tertiary-container font-bold">FROM</span> sales <span className="text-tertiary-container font-bold">WHERE</span> date &gt;= <span className="text-secondary-container bg-secondary/10 px-1.5 py-0.5 rounded">'2023-09-01'</span>;
                      </div>
                    </td>
                    <td className="px-6 py-5 text-right align-top">
                      <span className="font-code-sm text-[13px] font-bold text-secondary">0.042s</span>
                    </td>
                  </tr>
                  
                  <tr className="bg-surface-container-lowest/50 hover:bg-secondary/5 transition-colors group">
                    <td className="px-6 py-5 align-top">
                      <div className="flex items-start gap-4">
                        <div className="bg-surface-container p-2 rounded-lg mt-0.5">
                          <Sparkles size={16} className="text-secondary" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-on-surface leading-relaxed">"Show customers who haven't ordered since August."</p>
                          <p className="text-[11px] text-outline mt-1.5 uppercase tracking-wider font-medium">Oct 12, 13:05 &bull; User: S. Chen</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5 align-top">
                      <div className="font-code-sm text-[13px] bg-surface-container-low p-4 border border-outline-variant/50 text-on-surface-variant rounded">
                        <span className="text-tertiary-container font-bold">SELECT</span> * <span className="text-tertiary-container font-bold">FROM</span> users <span className="text-tertiary-container font-bold">WHERE</span> last_order &lt; <span className="text-secondary-container bg-secondary/10 px-1.5 py-0.5 rounded">'2023-08-01'</span>;
                      </div>
                    </td>
                    <td className="px-6 py-5 text-right align-top">
                      <span className="font-code-sm text-[13px] font-bold text-secondary">0.118s</span>
                    </td>
                  </tr>

                  <tr className="hover:bg-secondary/5 transition-colors group">
                    <td className="px-6 py-5 align-top">
                      <div className="flex items-start gap-4">
                        <div className="bg-surface-container p-2 rounded-lg mt-0.5">
                          <Sparkles size={16} className="text-secondary" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-on-surface leading-relaxed">"Which products are low on stock in Berlin?"</p>
                          <p className="text-[11px] text-outline mt-1.5 uppercase tracking-wider font-medium">Oct 11, 18:40 &bull; User: J. Doe</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5 align-top">
                      <div className="font-code-sm text-[13px] bg-surface-container-low p-4 border border-outline-variant/50 text-on-surface-variant rounded">
                        <span className="text-tertiary-container font-bold">SELECT</span> name <span className="text-tertiary-container font-bold">FROM</span> stock <span className="text-tertiary-container font-bold">WHERE</span> qty &lt; 10 <span className="text-tertiary-container font-bold">AND</span> loc = <span className="text-secondary-container bg-secondary/10 px-1.5 py-0.5 rounded">'BER'</span>;
                      </div>
                    </td>
                    <td className="px-6 py-5 text-right align-top">
                      <span className="font-code-sm text-[13px] font-bold text-secondary">0.051s</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <div className="p-4 bg-surface border-t border-outline-variant flex justify-center">
              <button className="flex items-center gap-1 text-sm font-bold text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
                View Full Audit Log
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Footer Visual */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 opacity-90 hover:opacity-100 transition-opacity">
        <div className="p-6 bg-primary-container text-on-primary-container relative overflow-hidden rounded-lg">
          <div className="relative z-10">
            <h4 className="font-title-sm text-lg font-bold mb-1 text-white">Intelligent Indexing</h4>
            <p className="font-body-sm text-sm text-white/80">94% of your local data is now vector-indexed for semantic search.</p>
          </div>
          <div className="absolute -right-4 -bottom-10 opacity-10 text-white">
            <Zap size={140} strokeWidth={1} />
          </div>
        </div>
        <div className="p-6 bg-surface-container-highest border border-outline-variant flex items-center justify-between rounded-lg">
          <div>
            <h4 className="font-title-sm text-lg font-bold text-on-surface mb-1">Security Checkup</h4>
            <p className="font-body-sm text-sm text-on-surface-variant">All database connections are encrypted using AES-256.</p>
          </div>
          <ShieldCheck size={36} className="text-secondary" />
        </div>
      </div>
    </div>
  );
}
