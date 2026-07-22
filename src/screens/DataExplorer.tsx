import { useState } from 'react';
import { MessageSquareText, Download, Share2, X, Filter, Columns, ChevronLeft, ChevronRight, Sparkles, Send, Database, BarChart2 } from 'lucide-react';

export function DataExplorer() {
  const [query, setQuery] = useState('');
  const [isQuerying, setIsQuerying] = useState(false);
  const [responseType, setResponseType] = useState<'dataframe' | 'chart' | 'text' | null>(null);
  const [results, setResults] = useState<any[]>([]);
  const [chartUrl, setChartUrl] = useState('');
  const [textAnswer, setTextAnswer] = useState('');
  const [columns, setColumns] = useState<string[]>([]);
  const [executedQuery, setExecutedQuery] = useState('');
  const [error, setError] = useState('');

  const handleQuery = async () => {
    if (!query.trim()) return;
    
    setIsQuerying(true);
    setError('');
    
    try {
      const response = await fetch('/api/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Query failed');
      }

      setResponseType(data.type);
      setExecutedQuery(query);
      
      if (data.type === 'dataframe') {
        const df = data.value || [];
        setResults(df);
        if (df && df.length > 0) {
          setColumns(Object.keys(df[0]));
        } else {
          setColumns([]);
        }
      } else if (data.type === 'chart') {
        // the value is the filename
        setChartUrl(`/charts/${data.value}`);
      } else if (data.type === 'text') {
        setTextAnswer(data.value);
      }
      
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsQuerying(false);
    }
  };

  return (
    <div className="p-8 pb-20 animate-in fade-in duration-300 h-full flex flex-col">
      {/* Query Input Area */}
      <div className="mb-6 bg-surface-container-lowest border border-outline-variant rounded-lg p-4 shadow-sm flex gap-4">
        <input 
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleQuery()}
          placeholder="Ask a question about your data... (e.g. 'Show me the top 5 rows' or 'Plot a bar chart of sales')"
          className="flex-1 bg-surface-container border border-outline-variant rounded-lg px-4 py-3 outline-none focus:border-secondary transition-colors"
          disabled={isQuerying}
        />
        <button 
          onClick={handleQuery}
          disabled={isQuerying || !query.trim()}
          className="bg-secondary text-on-secondary px-6 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-secondary/90 transition-colors disabled:opacity-50 cursor-pointer"
        >
          {isQuerying ? 'Analyzing...' : (
            <>
              <Send size={18} />
              Query
            </>
          )}
        </button>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-error-container/20 border border-error-container text-on-error-container rounded-lg">
          <p className="font-bold text-sm">Error</p>
          <p className="text-sm">{error}</p>
        </div>
      )}

      {/* Query Summary Header */}
      {executedQuery && !error && (
        <div className="mb-6 p-6 bg-surface-container-lowest border border-outline-variant rounded-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
          <div className="flex gap-4 items-start">
            <div className="mt-1 bg-secondary-container p-2.5 rounded-lg text-secondary">
              <MessageSquareText size={24} />
            </div>
            <div>
              <p className="text-label-caps text-xs font-bold text-on-surface-variant opacity-70 tracking-widest uppercase mb-1.5">Executed Query</p>
              <h2 className="font-title-sm text-lg font-semibold text-on-surface">"{executedQuery}"</h2>
            </div>
          </div>
        </div>
      )}

      {/* Dashboard Content Layout */}
      <div className="flex-1 min-h-0">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col shadow-sm h-full">
          
          {/* Header */}
          <div className="px-6 py-5 border-b border-outline-variant flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex flex-col xl:flex-row xl:items-center gap-4">
              <span className="font-title-sm text-lg font-bold whitespace-nowrap">
                Query Results
              </span>
            </div>
          </div>

          {/* Results Area */}
          <div className="overflow-auto custom-scrollbar flex-1">
            {!responseType ? (
              <div className="flex-1 flex flex-col items-center justify-center h-64 text-on-surface-variant">
                <Database size={48} className="mb-4 opacity-50" />
                <p>No results to display.</p>
                <p className="text-sm opacity-70 mt-1">Upload a dataset and run a query to see results here.</p>
              </div>
            ) : responseType === 'chart' ? (
              <div className="p-8 flex justify-center">
                <img src={chartUrl} alt="Generated Chart" className="max-w-full rounded-lg shadow-sm border border-outline-variant" />
              </div>
            ) : responseType === 'text' ? (
              <div className="p-8">
                 <p className="text-lg text-on-surface">{textAnswer}</p>
              </div>
            ) : responseType === 'dataframe' ? (
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead className="sticky top-0 bg-surface-container-lowest z-10">
                  <tr className="border-b border-outline-variant">
                    {columns.map((col) => (
                      <th key={col} className="px-6 py-4 text-xs font-label-caps font-bold text-on-surface-variant uppercase tracking-widest">{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/30 text-sm">
                  {results.map((row, index) => (
                    <tr key={index} className={`${index % 2 !== 0 ? 'bg-secondary/5' : ''} hover:bg-surface-container-low transition-colors group cursor-pointer`}>
                      {columns.map((col) => (
                        <td key={col} className="px-6 py-4 font-medium text-on-surface truncate max-w-[200px]">
                          {row[col] !== null ? String(row[col]) : 'NULL'}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
