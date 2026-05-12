import React from 'react';
import { Sun, Moon, Bell, Menu, Search, Github, User } from 'lucide-react';
import { cn } from '../lib/utils';

interface HeaderProps {
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  onMenuClick: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Header({ theme, setTheme, onMenuClick, searchQuery, setSearchQuery }: HeaderProps) {
  return (
    <header className="h-16 px-6 border-b border-slate-200 bg-white sticky top-0 z-30 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="p-2 -ml-2 text-slate-500 hover:bg-slate-50 rounded-lg md:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>
        
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="search" 
            placeholder="Search tools or files..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-2 bg-slate-100 border-transparent focus:bg-white focus:border-brand-primary rounded-xl text-sm w-64 transition-all outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button 
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          className="p-2 text-slate-500 hover:bg-slate-50 rounded-xl transition-all"
          title="Toggle theme"
        >
          {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
        </button>
        
        <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-xl transition-all relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 border border-white rounded-full" />
        </button>

        <div className="h-8 w-px bg-slate-200 mx-2" />
        
        <div className="flex items-center gap-3 pl-2">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold leading-none">Studio User</p>
            <p className="text-[10px] text-slate-400 font-medium leading-tight">poksfamily5@gmail.com</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold overflow-hidden border border-brand-primary/20">
            <User className="w-5 h-5" />
          </div>
        </div>
      </div>
    </header>
  );
}
