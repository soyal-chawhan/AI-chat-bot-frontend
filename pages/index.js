import React, { useEffect } from 'react';
import Link from 'next/link';
import TopNavBar from '../components/TopNavBar';

export default function LandingPage() {
  useEffect(() => {
    // Intersection Observer for scroll animations
    const observerOptions = {
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-10');
        }
      });
    }, observerOptions);

    const divs = document.querySelectorAll('section > div');
    divs.forEach(el => {
      el.classList.add('transition-all', 'duration-1000', 'opacity-0', 'translate-y-10');
      observer.observe(el);
    });

    return () => {
      divs.forEach(el => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="bg-[#0b1326] text-[#dae2fd] selection:bg-[#2e5bff]/30 selection:text-white min-h-screen">
      <TopNavBar />

      <main className="pt-24">
        {/* Hero Section */}
        <section className="relative px-margin-mobile md:px-margin-desktop py-20 overflow-hidden hero-gradient">
          <div className="max-w-container-max-width mx-auto text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel mb-8 border border-[#2e5bff]/20">
              <span className="w-2 h-2 rounded-full bg-[#2e5bff] animate-pulse"></span>
              <span className="font-label-sm text-label-sm text-[#89ceff] uppercase tracking-widest">v2.0 Now Available</span>
            </div>
            
            <h1 className="font-display-lg text-display-lg md:text-[80px] md:leading-[1] text-white mb-6 max-w-4xl mx-auto tracking-tighter">
              Intelligent Conversations, <span className="text-[#89ceff] italic font-normal">Elevated.</span>
            </h1>
            
            <p className="font-body-lg text-body-lg text-[#c4c5d9] max-w-2xl mx-auto mb-10">
              Experience the future of communication with Aura. Built on a cutting-edge <span className="text-white font-semibold">Next.js &amp; Tailwind</span> stack for sub-millisecond latency and ethereal performance.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
              <Link href="/auth?mode=signup">
                <button className="w-full sm:w-auto px-10 py-4 bg-[#2e5bff] text-white font-headline-md text-headline-md rounded-xl hover:translate-y-[-2px] hover:shadow-lg hover:shadow-[#2e5bff]/40 transition-all active:scale-95">
                  Start Chatting Free
                </button>
              </Link>
              <Link href="/auth?mode=login">
                <button className="w-full sm:w-auto px-10 py-4 glass-panel text-white font-headline-md text-headline-md rounded-xl hover:bg-white/5 transition-all active:scale-95">
                  View Demo
                </button>
              </Link>
            </div>

            {/* Chat Preview Mockup */}
            <div className="relative max-w-5xl mx-auto animate-float">
              <div className="absolute inset-0 bg-[#2e5bff]/10 blur-[120px] rounded-full"></div>
              <div className="glass-panel rounded-2xl overflow-hidden shadow-2xl border border-white/10 relative z-10 bg-[#171f33]/30">
                <div className="flex items-center gap-2 p-4 bg-[#171f33]/50 border-b border-white/5">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#ffb4ab]/40"></div>
                    <div className="w-3 h-3 rounded-full bg-[#c0c1ff]/40"></div>
                    <div className="w-3 h-3 rounded-full bg-[#b8c3ff]/40"></div>
                  </div>
                  <div className="mx-auto flex items-center gap-2 text-[#c4c5d9]">
                    <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
                    <span className="font-label-sm text-label-sm">Aura v2.0 - GPT-4 Turbo</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-12 min-h-[500px]">
                  {/* Mock Sidebar */}
                  <div className="hidden md:block col-span-3 border-r border-white/5 bg-[#171f33]/30 p-4">
                    <div className="space-y-4">
                      <div className="h-8 bg-white/5 rounded-lg w-3/4"></div>
                      <div className="space-y-2">
                        <div className="h-10 bg-[#2e5bff]/20 rounded-lg border border-[#2e5bff]/20"></div>
                        <div className="h-10 bg-white/5 rounded-lg"></div>
                        <div className="h-10 bg-white/5 rounded-lg"></div>
                      </div>
                    </div>
                  </div>
                  {/* Mock Chat Area */}
                  <div className="col-span-12 md:col-span-9 p-6 flex flex-col justify-end gap-6 bg-[#0b1326]/20">
                    <div className="flex gap-4 max-w-md">
                      <div className="w-8 h-8 rounded-full bg-[#2e5bff]/20 flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-[#89ceff] text-[16px]">psychology</span>
                      </div>
                      <div className="glass-panel p-4 rounded-2xl rounded-tl-none text-left bg-[#171f33]/60">
                        <p className="font-body-md text-body-md">How can I assist your workflow today? I've analyzed your project and can help with the Next.js optimization.</p>
                      </div>
                    </div>
                    <div className="flex gap-4 max-w-md ml-auto flex-row-reverse">
                      <div className="w-8 h-8 rounded-full bg-[#222a3d] flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-[16px] text-[#b8c3ff]">person</span>
                      </div>
                      <div className="bg-[#222a3d] p-4 rounded-2xl rounded-tr-none text-left">
                        <p className="font-body-md text-body-md">Help me refactor the global state using Server Actions.</p>
                      </div>
                    </div>
                    <div className="mt-4 p-4 glass-panel rounded-xl flex items-center gap-3 bg-[#171f33]/40">
                      <span className="material-symbols-outlined text-[#c4c5d9]">attach_file</span>
                      <div className="flex-1 h-6 bg-white/5 rounded"></div>
                      <span className="material-symbols-outlined text-[#2e5bff]">send</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Features Grid */}
        <section className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max-width mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-headline-lg text-headline-lg text-white mb-4">Precision Engineering</h2>
            <p className="font-body-md text-body-md text-[#c4c5d9]">Sophisticated tools for high-performance intelligence.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Large Feature */}
            <div className="md:col-span-2 glass-panel p-8 rounded-3xl group hover:border-[#2e5bff]/30 transition-all bg-[#171f33]/20">
              <div className="flex flex-col h-full justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#2e5bff]/10 flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-[#2e5bff]">rocket_launch</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-white mb-4">Real-Time Fluidity</h3>
                  <p className="font-body-md text-body-md text-[#c4c5d9] max-w-lg">
                    Leveraging advanced WebSockets for instant data transmission. Aura feels like a local process, responding with zero perceived latency across any device.
                  </p>
                </div>
                <div className="mt-8 pt-8 border-t border-white/5 flex gap-4 overflow-hidden">
                  <div className="px-4 py-2 bg-[#171f33] rounded-lg font-label-sm text-label-sm">WS Protocol</div>
                  <div className="px-4 py-2 bg-[#171f33] rounded-lg font-label-sm text-label-sm">Low Latency</div>
                  <div className="px-4 py-2 bg-[#171f33] rounded-lg font-label-sm text-label-sm">Auto-Scale</div>
                </div>
              </div>
            </div>
            {/* Small Feature 1 */}
            <div className="glass-panel p-8 rounded-3xl hover:translate-y-[-4px] transition-all bg-[#171f33]/20">
              <div className="w-12 h-12 rounded-xl bg-[#c0c1ff]/10 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-[#c0c1ff]">database</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-white mb-4">Smart History</h3>
              <p className="font-body-md text-body-md text-[#c4c5d9]">
                Context-aware memory that grows with your interactions. Never lose a thought again.
              </p>
            </div>
            {/* Small Feature 2 */}
            <div className="glass-panel p-8 rounded-3xl hover:translate-y-[-4px] transition-all bg-[#171f33]/20">
              <div className="w-12 h-12 rounded-xl bg-[#89ceff]/10 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-[#89ceff]">lock</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-white mb-4">Enterprise Security</h3>
              <p className="font-body-md text-body-md text-[#c4c5d9]">
                End-to-end encryption for every interaction. Your data remains yours, always.
              </p>
            </div>
            {/* Medium Feature */}
            <div className="md:col-span-2 glass-panel p-8 rounded-3xl flex flex-col md:flex-row gap-8 items-center bg-[#171f33]/20">
              <div className="flex-1 text-left">
                <h3 className="font-headline-md text-headline-md text-white mb-4">GPT-4 Native Integration</h3>
                <p className="font-body-md text-body-md text-[#c4c5d9] mb-6">
                  Deep-level integration with the world's most advanced LLMs. Switch between models seamlessly while maintaining session state and memory consistency.
                </p>
                <Link href="/auth">
                  <span className="text-[#2e5bff] font-label-md text-label-md flex items-center gap-2 group cursor-pointer hover:underline">
                    Explore models <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </span>
                </Link>
              </div>
              <div className="w-full md:w-64 aspect-square rounded-2xl bg-[#222a3d] relative overflow-hidden shrink-0">
                <img
                  className="w-full h-full object-cover opacity-60"
                  alt="Glass prism showing spectral reflection"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_WEwTlNdXEOYEU0AMydcW4_eD0rwgzR-hqmsNxqacsb8ih35S14jkYVPXGN6n-802O1Rl6vYczzaC7LpoqmZSZ1Lkd3Vz_V-n3qsUkoWPJ5-1JNQ_Pzahcg1CdypbBOER-HzIr73dJJXlUP6mDnjmtfEo23njmwoEp58lICtvvBoTtMF-KsYBA7TrMmOF_aS5IyhsPCtC6QADPAuV6ODk0MjyhoScJgAS7baFOtOaimCIxEOyGJi4TxJGfEUQCS-a-EpZRHeFXPSP"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#222a3d] to-transparent"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Dynamic CTA */}
        <section className="py-24">
          <div className="max-w-4xl mx-auto px-margin-mobile text-center">
            <div className="glass-panel p-12 md:p-20 rounded-[40px] relative overflow-hidden bg-[#171f33]/30">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#2e5bff]/10 blur-[80px]"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#c0c1ff]/10 blur-[80px]"></div>
              <h2 className="font-display-lg text-headline-lg md:text-[56px] text-white mb-6 leading-tight">Ready to elevate your intelligence?</h2>
              <p className="font-body-lg text-body-lg text-[#c4c5d9] mb-10 max-w-xl mx-auto">
                Join 20,000+ developers and businesses building the next generation of conversational apps on Aura.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/auth?mode=signup">
                  <button className="px-8 py-4 bg-[#2e5bff] text-white font-headline-md text-headline-md rounded-xl hover:shadow-xl hover:shadow-[#2e5bff]/40 transition-all glow-button">
                    Get Started Now
                  </button>
                </Link>
                <button className="px-8 py-4 bg-transparent border border-outline/30 text-white font-headline-md text-headline-md rounded-xl hover:bg-white/5 transition-all">
                  Talk to Sales
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 bg-[#060e20] border-t border-white/5">
        <div className="max-w-container-max-width mx-auto px-margin-desktop flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <span className="font-label-md text-label-md text-white font-bold tracking-tight">Aura AI</span>
            <p className="font-body-sm text-body-sm text-[#c4c5d9]">© 2026 Aura AI. All rights reserved.</p>
          </div>
          <div className="flex gap-8">
            <a className="font-body-sm text-body-sm text-[#c4c5d9] hover:text-white hover:underline transition-opacity duration-200" href="#">Privacy Policy</a>
            <a className="font-body-sm text-body-sm text-[#c4c5d9] hover:text-white hover:underline transition-opacity duration-200" href="#">Terms of Service</a>
            <a className="font-body-sm text-body-sm text-[#c4c5d9] hover:text-white hover:underline transition-opacity duration-200" href="#">Status</a>
            <a className="font-body-sm text-body-sm text-[#c4c5d9] hover:text-white hover:underline transition-opacity duration-200" href="#">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
