import React, { useState, useRef } from 'react';
import { FolderOpen, Zap, FileText, Database, FileJson, History, Edit2, Trash2, CheckCircle, AlertCircle, UploadCloud } from 'lucide-react';

export function DataSources() {
  const [testStatus, setTestStatus] = useState<'idle' | 'success' | 'error' | 'loading'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setTestStatus('loading');
    
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to upload');
      }

      setTestStatus('success');
      setSuccessMessage(`Loaded ${data.rows} rows from ${file.name}`);
    } catch (err: any) {
      setTestStatus('error');
      setErrorMessage(err.message);
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto pb-20 animate-in fade-in duration-300">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="font-headline-md text-3xl font-bold mb-2 text-on-surface">Data Source Setup</h1>
        <p className="text-on-surface-variant">Upload your local data sources to begin natural language querying.</p>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Input Area: Upload Local File */}
        <div className="col-span-1 lg:col-span-8 bg-surface-container-lowest border border-outline-variant p-8 rounded-xl shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <UploadCloud size={24} className="text-secondary" />
            <h2 className="font-title-sm text-xl font-semibold">Upload Local File</h2>
          </div>
          
          <div className="space-y-6">
            <div className="space-y-3">
              <label className="font-label-caps text-xs font-bold text-on-surface-variant tracking-widest uppercase">CSV File</label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input 
                  type="file"
                  accept=".csv"
                  className="hidden"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                />
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  disabled={testStatus === 'loading'}
                  className="px-6 py-3 bg-secondary text-on-secondary font-label-caps text-xs font-bold tracking-wider rounded-lg hover:bg-secondary/90 transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer disabled:opacity-50 w-full sm:w-auto"
                >
                  <UploadCloud size={16} />
                  {testStatus === 'loading' ? 'Uploading...' : 'Select CSV File'}
                </button>
              </div>
              <p className="text-xs text-on-surface-variant">Upload a CSV file to query it using natural language.</p>
            </div>

            {/* Connection Feedback */}
            {testStatus === 'success' && (
              <div className="animate-in fade-in slide-in-from-top-2 duration-300 border border-secondary-container bg-secondary-container/20 p-4 rounded-lg flex items-start gap-3 text-on-secondary-container">
                <CheckCircle size={20} className="mt-0.5 text-secondary flex-shrink-0" />
                <div>
                  <p className="font-label-caps text-xs font-bold tracking-wider uppercase mb-1">Data Loaded Successfully</p>
                  <p className="text-sm">{successMessage}</p>
                </div>
              </div>
            )}
            
            {testStatus === 'error' && (
              <div className="animate-in fade-in slide-in-from-top-2 duration-300 border border-error-container bg-error-container/20 p-4 rounded-lg flex items-start gap-3 text-on-error-container">
                <AlertCircle size={20} className="mt-0.5 text-error flex-shrink-0" />
                <div>
                  <p className="font-label-caps text-xs font-bold tracking-wider uppercase mb-1">Upload Failed</p>
                  <p className="text-sm">{errorMessage}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Instructions/Format Card */}
        <div className="col-span-1 lg:col-span-4 bg-primary-container text-white border border-primary-container p-8 rounded-xl shadow-sm">
          <h3 className="font-label-caps text-xs text-on-primary-fixed-variant mb-6 uppercase tracking-widest font-bold">Supported Formats</h3>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <FileText size={24} className="text-secondary-fixed flex-shrink-0 mt-1" />
              <div>
                <p className="font-title-sm font-semibold leading-tight text-white mb-1.5">CSV</p>
                <p className="text-sm text-white/70 leading-relaxed">Standard comma-separated values.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Database size={24} className="text-secondary-fixed flex-shrink-0 mt-1" />
              <div>
                <p className="font-title-sm font-semibold leading-tight text-white mb-1.5">SQLite</p>
                <p className="text-sm text-white/70 leading-relaxed">Local relational database files (.db, .sqlite).</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <FileJson size={24} className="text-secondary-fixed flex-shrink-0 mt-1" />
              <div>
                <p className="font-title-sm font-semibold leading-tight text-white mb-1.5">JSON</p>
                <p className="text-sm text-white/70 leading-relaxed">Structured data objects and arrays.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Saved Connections Table */}
        <div className="col-span-1 lg:col-span-12 bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden mt-4 shadow-sm">
          <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface-container-low/50">
            <div className="flex items-center gap-3">
              <History size={20} className="text-secondary" />
              <h2 className="font-title-sm text-lg font-semibold text-on-surface">Saved Connections</h2>
            </div>
            <span className="bg-secondary-container text-on-secondary-container font-label-caps text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">3 Active</span>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[800px]">
              <thead className="bg-surface-container-low text-on-surface-variant font-label-caps text-xs border-b border-outline-variant uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4 font-bold">Name</th>
                  <th className="px-6 py-4 font-bold">Format</th>
                  <th className="px-6 py-4 font-bold">Path</th>
                  <th className="px-6 py-4 font-bold">Status</th>
                  <th className="px-6 py-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b border-outline-variant/30 hover:bg-surface-container-high transition-colors group">
                  <td className="px-6 py-4 font-semibold text-on-surface">Quarterly_Sales_2023</td>
                  <td className="px-6 py-4 text-on-surface-variant font-medium">CSV</td>
                  <td className="px-6 py-4 font-code-sm text-[13px] text-on-surface-variant">/vol/datasets/sales_q3.csv</td>
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-2 text-on-surface font-medium">
                      <span className="w-2 h-2 rounded-full bg-secondary"></span>
                      Connected
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-on-surface-variant hover:text-primary transition-colors rounded hover:bg-surface-container cursor-pointer"><Edit2 size={16} /></button>
                      <button className="p-2 text-on-surface-variant hover:text-error transition-colors rounded hover:bg-error-container/50 cursor-pointer"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
                <tr className="bg-secondary/5 border-b border-outline-variant/30 hover:bg-surface-container-high transition-colors group">
                  <td className="px-6 py-4 font-semibold text-on-surface">User_Analytics_Main</td>
                  <td className="px-6 py-4 text-on-surface-variant font-medium">SQLite</td>
                  <td className="px-6 py-4 font-code-sm text-[13px] text-on-surface-variant">C:/Analytics/users.sqlite</td>
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-2 text-on-surface-variant font-medium">
                      <span className="w-2 h-2 rounded-full bg-outline-variant"></span>
                      Idle
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-on-surface-variant hover:text-primary transition-colors rounded hover:bg-surface-container cursor-pointer"><Edit2 size={16} /></button>
                      <button className="p-2 text-on-surface-variant hover:text-error transition-colors rounded hover:bg-error-container/50 cursor-pointer"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
                <tr className="border-b border-outline-variant/30 hover:bg-surface-container-high transition-colors group">
                  <td className="px-6 py-4 font-semibold text-on-surface">Legacy_Inventory_Data</td>
                  <td className="px-6 py-4 text-on-surface-variant font-medium">JSON</td>
                  <td className="px-6 py-4 font-code-sm text-[13px] text-on-surface-variant">/mnt/sata1/backup/inv.json</td>
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-2 text-error font-medium">
                      <span className="w-2 h-2 rounded-full bg-error"></span>
                      Disconnected
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-on-surface-variant hover:text-primary transition-colors rounded hover:bg-surface-container cursor-pointer"><Edit2 size={16} /></button>
                      <button className="p-2 text-on-surface-variant hover:text-error transition-colors rounded hover:bg-error-container/50 cursor-pointer"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
