import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function SideBar() {
  const router = useRouter();

  const menuItems = [
    { name: 'New Chat', icon: 'add_comment', path: '/dashboard' },
    { name: 'Library', icon: 'database', path: '#' },
    { name: 'Models', icon: 'psychology', path: '#' },
    { name: 'Analytics', icon: 'insights', path: '#' },
  ];

  return (
    <aside className="h-screen w-64 flex-shrink-0 bg-[#131b2e]/80 dark:bg-[#131b2e]/80 backdrop-blur-lg border-r border-[#434656]/20 flex flex-col p-4 gap-2 z-40 hidden md:flex text-[#dae2fd]">
      {/* Header section */}
      <div className="px-2 py-4 mb-2">
        <Link href="/">
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-[#2e5bff] flex items-center justify-center text-white primary-glow">
              <span className="material-symbols-outlined">auto_awesome</span>
            </div>
            <div>
              <h2 className="font-headline-md text-headline-md font-bold text-white leading-tight">Aura</h2>
              <p className="font-label-sm text-label-sm text-[#c4c5d9]/70">Enterprise Plan</p>
            </div>
          </div>
        </Link>
      </div>

      {/* Navigation Tabs */}
      <nav className="flex-1 flex flex-col gap-1 overflow-y-auto scrollbar-hide">
        {menuItems.map((item, index) => {
          const isActive = router.pathname === item.path && item.name !== 'New Chat';
          return (
            <Link key={index} href={item.path}>
              <button
                className={`w-full flex items-center gap-3 rounded-xl px-4 py-3 active:scale-98 transition-all ${
                  item.name === 'New Chat'
                    ? 'bg-[#2e5bff] text-white hover:opacity-90 shadow-[0_0_15px_rgba(46,91,255,0.4)]'
                    : isActive
                    ? 'bg-[#171f33] text-white'
                    : 'text-[#c4c5d9] hover:bg-[#2d3449]/30 hover:translate-x-1'
                }`}
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                <span className="font-label-md text-label-md font-medium">{item.name}</span>
              </button>
            </Link>
          );
        })}

        <div className="mt-6 px-2 mb-2">
          <span className="font-label-sm text-label-sm text-[#8e90a2] uppercase tracking-widest opacity-50">Recent History</span>
        </div>
        <button className="text-left px-4 py-2 text-[#c4c5d9] hover:text-white hover:bg-[#2d3449]/20 rounded-lg text-body-sm transition-colors truncate">
          Quantum Computing Logic
        </button>
        <button className="text-left px-4 py-2 text-[#c4c5d9] hover:text-white hover:bg-[#2d3449]/20 rounded-lg text-body-sm transition-colors truncate">
          Ethical AI Frameworks
        </button>
        <button className="text-left px-4 py-2 text-[#c4c5d9] hover:text-white hover:bg-[#2d3449]/20 rounded-lg text-body-sm transition-colors truncate">
          Neural Net Visualization
        </button>
      </nav>

      {/* Footer section */}
      <div className="mt-auto border-t border-[#434656]/10 pt-4 flex flex-col gap-1">
        <button className="w-full mb-3 py-2 px-4 bg-[#0074a6]/20 text-[#89ceff] border border-[#0074a6]/40 rounded-xl font-label-md text-label-md hover:opacity-90 transition-opacity">
          Upgrade to Pro
        </button>
        
        <Link href="/settings">
          <button
            className={`w-full flex items-center gap-3 rounded-xl px-4 py-3 active:scale-98 transition-all ${
              router.pathname === '/settings'
                ? 'bg-[#2e5bff]/20 text-[#b8c3ff] border border-[#2e5bff]/30'
                : 'text-[#c4c5d9] hover:bg-[#2d3449]/30'
            }`}
          >
            <span className="material-symbols-outlined">settings</span>
            <span className="font-label-md text-label-md font-medium">Settings</span>
          </button>
        </Link>

        <button className="w-full flex items-center gap-3 text-[#c4c5d9] hover:bg-[#2d3449]/30 rounded-xl px-4 py-3 active:scale-98 transition-all">
          <span className="material-symbols-outlined">help_outline</span>
          <span className="font-label-md text-label-md font-medium">Help</span>
        </button>

        <div className="flex items-center gap-3 px-2 py-4 mt-2">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-[#2e5bff]/30">
            <img
              alt="User Profile"
              className="h-full w-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxA8vyyw1aDMAvBRxWd16Fw52EDAS9gxcJnMa7j6xz3hxSWfbhVOXPp5d0z3qF3OKiDaSgs9g775spmkNz2zMpXzIb_XedL-sqqvcE6VOsCKjugYC__xbIwgjWQFon3OQz3R_tkqTZ1pfHMUU9F4XmT0FJOsHbP_BlRMohCEXqY3aZcrkj83l0w0V-8AH3di_xRQLIRBGNfVUuoNCIdPRDC_c1PDXEef5J6bixMmHjPlqEesDAoF2sOOaRYMwMYMHSF4iRI9K2DtlY"
            />
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-body-sm font-semibold truncate">Alex Chen</p>
            <p className="text-[10px] text-[#c4c5d9] uppercase tracking-tighter">Pro Developer</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
