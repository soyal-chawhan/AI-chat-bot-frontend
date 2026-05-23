import React from 'react';
import Link from 'next/link';

export default function TopNavBar() {
  return (
    <header className="fixed top-0 w-full z-50 bg-[#0b1326]/80 backdrop-blur-xl border-b border-white/10 shadow-sm">
      <nav className="flex items-center justify-between px-margin-desktop py-4 max-w-container-max-width mx-auto text-[#dae2fd]">
        <div className="flex items-center gap-8">
          <Link href="/">
            <span className="font-headline-md text-headline-md font-bold text-white tracking-tight cursor-pointer">Aura AI</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link href="#product">
              <span className="font-body-md text-body-md text-primary font-semibold border-b-2 border-primary pb-1 active:scale-95 transition-transform cursor-pointer">Product</span>
            </Link>
            <Link href="#features">
              <span className="font-body-md text-body-md text-[#c4c5d9] hover:text-white transition-colors active:scale-95 transition-transform cursor-pointer">Features</span>
            </Link>
            <Link href="#pricing">
              <span className="font-body-md text-body-md text-[#c4c5d9] hover:text-white transition-colors active:scale-95 transition-transform cursor-pointer">Pricing</span>
            </Link>
            <Link href="#docs">
              <span className="font-body-md text-body-md text-[#c4c5d9] hover:text-white transition-colors active:scale-95 transition-transform cursor-pointer">Docs</span>
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/auth?mode=login">
            <button className="hidden md:block font-body-md text-body-md text-[#c4c5d9] hover:text-white transition-colors px-4 py-2">
              Sign In
            </button>
          </Link>
          <Link href="/auth?mode=signup">
            <button className="bg-[#2e5bff] text-white font-body-md text-body-md px-6 py-2.5 rounded-full glow-button hover:opacity-90 active:scale-95 transition-all">
              Get Started
            </button>
          </Link>
        </div>
      </nav>
    </header>
  );
}
