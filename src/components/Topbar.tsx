import { Search, Network, RefreshCw, Bell } from 'lucide-react';

export function Topbar() {
  return (
    <header className="h-16 w-full sticky top-0 z-30 bg-surface-container-lowest border-b border-outline-variant flex justify-between items-center px-8">
      <div className="flex items-center gap-8 flex-1">
        <span className="font-headline-md text-xl font-black text-on-surface md:hidden">DataTalk</span>
        <div className="relative w-full max-w-md hidden md:block">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <input 
            className="w-full bg-surface-container-low border border-outline-variant rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-1 focus:ring-secondary focus:outline-none placeholder:text-on-surface-variant/60" 
            placeholder="Search tables, columns, or assets..." 
            type="text"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-4 border-r border-outline-variant hidden sm:flex">
          <button className="p-2 text-on-surface-variant hover:text-primary transition-colors rounded-full hover:bg-surface-container-high cursor-pointer">
            <Network size={20} />
          </button>
          <button className="p-2 text-on-surface-variant hover:text-primary transition-colors rounded-full hover:bg-surface-container-high cursor-pointer">
            <RefreshCw size={20} />
          </button>
          <button className="p-2 text-on-surface-variant hover:text-primary transition-colors relative rounded-full hover:bg-surface-container-high cursor-pointer">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border border-white"></span>
          </button>
        </div>
        <button className="bg-primary text-on-primary px-6 py-2 rounded-lg font-title-sm hover:opacity-90 transition-opacity cursor-pointer">
          Connect
        </button>
      </div>
    </header>
  );
}
