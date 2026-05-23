import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import SideBar from '../components/SideBar';
import { getProfile, updateProfile } from '../services/api';

export default function SettingsPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [bio, setBio] = useState('');
  const [botName, setBotName] = useState('Aura Pro v4');
  const [tone, setTone] = useState('Sophisticated & Professional');
  const [memory, setMemory] = useState(50);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ type: '', text: '' });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/auth');
      return;
    }

    // Fetch live profile or fallback to localStorage
    const savedUser = JSON.parse(localStorage.getItem('user') || '{}');
    setUser(savedUser);
    setFullName(savedUser.fullName || 'Alexander Sterling');
    setEmail(savedUser.email || 'alex@aura.ai');
    setBio(savedUser.bio || 'Head of AI Research at Sterling Tech Lab.');

    getProfile()
      .then((res) => {
        if (res.user) {
          setUser(res.user);
          setFullName(res.user.fullName || '');
          setEmail(res.user.email || '');
          setBio(res.user.bio || '');
        }
      })
      .catch((err) => console.log('Using cached user profile data', err));
  }, []);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg({ type: '', text: '' });
    try {
      const res = await updateProfile({ fullName, bio });
      setMsg({ type: 'success', text: 'Profile updated successfully!' });
      setUser(res.user);
    } catch (err) {
      setMsg({ type: 'error', text: err.message || 'Failed to update profile.' });
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <div className="min-h-screen bg-[#0b1326] flex items-center justify-center text-white">Loading Settings...</div>;

  return (
    <div className="bg-[#0b1326] text-[#dae2fd] min-h-screen flex overflow-hidden">
      {/* Shared SideBar */}
      <SideBar />

      {/* Main Content Canvas */}
      <main className="flex-1 h-screen overflow-y-auto bg-[#0b1326] relative">
        {/* Decorative background gradients */}
        <div className="absolute top-[-10%] left-[-10%] w-[35%] h-[35%] rounded-full bg-primary/5 blur-[120px] floating-element"></div>

        {/* Floating Header */}
        <header className="sticky top-0 z-10 px-margin-desktop py-8 bg-[#0b1326]/80 backdrop-blur-md border-b border-white/5">
          <div className="max-w-container-max-width mx-auto flex justify-between items-center">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-white font-bold tracking-tight">User Settings</h2>
              <p className="font-body-md text-body-md text-[#c4c5d9]">Personalize your AI workspace experience</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-full overflow-hidden border border-[#2e5bff]/30">
                <img
                  alt="User Profile"
                  className="h-full w-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUTKEe0_MP-cxYEbBjtuWMaqM3wRrMMc19H0ugCZJsBNU9zrF4KVQm8w75hRJxh6QSO6DJq4xyo_xf49Hmc2D24S7pgW8a0sIKIfFu2rooN0l5eCz4mwBKepPqEytJgWJ8DDMZVP25ggHG7ODVCJC2eA114vSOOhDcy9eyvQPGrQlovqJbosmEOMaaCdcRrXHSkHTyXOzd2-zXbofnGWWaL7bMQeYt3cHq-fkQh0G9jcpxiHQ3vXx7wRzd_rkZJ7Yyw1vDPKuXW_Xl"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Settings Grid */}
        <div className="max-w-container-max-width mx-auto px-margin-desktop py-12">
          {msg.text && (
            <div
              className={`mb-8 p-4 rounded-xl text-sm font-medium border text-left max-w-4xl mx-auto ${
                msg.type === 'success'
                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                  : 'bg-[#ffb4ab]/10 border-[#ffb4ab]/20 text-[#ffb4ab]'
              }`}
            >
              {msg.text}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Profile Section */}
            <section className="md:col-span-7 glass-card p-8 rounded-3xl bg-[#171f33]/30 text-left">
              <div className="flex items-center gap-3 mb-8">
                <span className="material-symbols-outlined text-[#2e5bff]">person</span>
                <h3 className="font-headline-md text-headline-md text-white font-bold">Profile Information</h3>
              </div>
              
              <form onSubmit={handleUpdateProfile} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="font-label-md text-label-md text-[#c4c5d9] block">Full Name</label>
                    <input
                      className="w-full bg-[#060e20]/50 border border-white/5 rounded-xl px-4 py-3 font-body-md text-body-md text-white focus:ring-2 focus:ring-[#2e5bff]/50 transition-all outline-none"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="font-label-md text-label-md text-[#c4c5d9] block">Email Address</label>
                    <input
                      className="w-full bg-[#060e20]/30 border border-white/5 rounded-xl px-4 py-3 font-body-md text-body-md text-[#8e90a2] cursor-not-allowed outline-none"
                      type="email"
                      value={email}
                      disabled
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="font-label-md text-label-md text-[#c4c5d9] block">Bio / Organization</label>
                  <textarea
                    className="w-full bg-[#060e20]/50 border border-white/5 rounded-xl px-4 py-3 font-body-md text-body-md text-white focus:ring-2 focus:ring-[#2e5bff]/50 transition-all outline-none resize-none"
                    rows="3"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                  />
                </div>
                
                <div className="pt-4 flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-2 border border-white/10 hover:bg-white/5 rounded-lg font-label-md text-label-md transition-all active:scale-95 text-[#b8c3ff]"
                    disabled={loading}
                  >
                    {loading ? 'Updating...' : 'Update Profile'}
                  </button>
                </div>
              </form>
            </section>

            {/* Appearance Section (Bento Card) */}
            <section className="md:col-span-5 glass-card p-8 rounded-3xl bg-[#171f33]/30 flex flex-col justify-between text-left">
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <span className="material-symbols-outlined text-[#2e5bff]">palette</span>
                  <h3 className="font-headline-md text-headline-md text-white font-bold">Appearance</h3>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-[#171f33]/50 rounded-2xl border border-white/5">
                    <div className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-[#c4c5d9]">dark_mode</span>
                      <div>
                        <p className="font-label-md text-label-md text-white">Theme Mode</p>
                        <p className="text-[12px] text-[#c4c5d9]">Switch between light and dark</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isDarkMode}
                        onChange={() => setIsDarkMode(!isDarkMode)}
                        className="sr-only"
                      />
                      <div className={`w-11 h-6 rounded-full transition-colors duration-200 relative ${isDarkMode ? 'bg-[#2e5bff]' : 'bg-[#2d3449]'}`}>
                        <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 ${isDarkMode ? 'translate-x-5' : ''}`}></div>
                      </div>
                    </label>
                  </div>

                  <div className="p-4 bg-[#171f33]/50 rounded-2xl border border-white/5">
                    <p className="font-label-md text-label-md text-white mb-4">Interface Density</p>
                    <div className="flex gap-2">
                      <button className="flex-1 py-2 bg-[#2e5bff]/20 text-[#b8c3ff] border border-[#2e5bff]/40 rounded-lg text-[12px] font-bold">COMPACT</button>
                      <button className="flex-1 py-2 bg-[#060e20]/50 text-[#c4c5d9] border border-white/5 rounded-lg text-[12px] hover:bg-[#2d3449]/30 transition-all">RELAXED</button>
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-[11px] text-[#c4c5d9]/50 italic mt-8 text-center font-label-sm">Changes apply instantly across all devices.</p>
            </section>

            {/* AI Personalization Section */}
            <section className="md:col-span-12 glass-card p-8 rounded-3xl bg-[#171f33]/30 text-left">
              <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[#2e5bff]">smart_toy</span>
                  <h3 className="font-headline-md text-headline-md text-white font-bold">AI Identity</h3>
                </div>
                <span className="bg-[#0074a6]/20 text-[#89ceff] border border-[#0074a6]/30 px-3 py-1 rounded-full font-label-sm text-label-sm">Active Configuration</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="space-y-4">
                  <label className="font-label-md text-label-md text-[#c4c5d9] block">Chatbot Name</label>
                  <input
                    className="w-full bg-[#060e20]/50 border border-white/5 rounded-xl px-4 py-3 font-body-md text-body-md text-white focus:ring-2 focus:ring-[#2e5bff]/50 transition-all outline-none"
                    type="text"
                    value={botName}
                    onChange={(e) => setBotName(e.target.value)}
                  />
                  <p className="text-[12px] text-[#c4c5d9]">The name used in session headers and exports.</p>
                </div>
                <div className="space-y-4">
                  <label className="font-label-md text-label-md text-[#c4c5d9] block">Tone of Voice</label>
                  <select
                    className="w-full bg-[#060e20]/50 border border-white/5 rounded-xl px-4 py-3.5 font-body-md text-body-md text-white focus:ring-2 focus:ring-[#2e5bff]/50 transition-all outline-none appearance-none"
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                  >
                    <option className="bg-[#0b1326]">Sophisticated &amp; Professional</option>
                    <option className="bg-[#0b1326]">Concise &amp; Direct</option>
                    <option className="bg-[#0b1326]">Creative &amp; Exploratory</option>
                    <option className="bg-[#0b1326]">Supportive &amp; Detailed</option>
                  </select>
                </div>
                <div className="space-y-4">
                  <label className="font-label-md text-label-md text-[#c4c5d9] block">Memory Depth</label>
                  <input
                    className="w-full h-2 bg-[#060e20]/50 border border-white/5 rounded-lg appearance-none cursor-pointer accent-[#2e5bff]"
                    type="range"
                    min="0"
                    max="100"
                    value={memory}
                    onChange={(e) => setMemory(parseInt(e.target.value))}
                  />
                  <div className="flex justify-between text-[11px] text-[#c4c5d9] font-label-sm">
                    <span>SESSION ONLY</span>
                    <span>LONG-TERM</span>
                  </div>
                </div>
              </div>
            </section>

            {/* API & Security Section */}
            <section className="md:col-span-8 glass-card p-8 rounded-3xl bg-[#171f33]/30 text-left">
              <div className="flex items-center gap-3 mb-8">
                <span className="material-symbols-outlined text-[#2e5bff]">key</span>
                <h3 className="font-headline-md text-headline-md text-white font-bold">API Management</h3>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-[#171f33]/50 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-[#0074a6]/20 rounded-lg border border-[#0074a6]/30">
                      <span className="material-symbols-outlined text-[#89ceff]">token</span>
                    </div>
                    <div>
                      <p className="font-label-md text-label-md text-white">Production Key</p>
                      <p className="font-label-sm text-label-sm text-[#c4c5d9]">aura_live_2839...9x2</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-white/5 rounded-lg transition-all text-[#c4c5d9] hover:text-white">
                      <span className="material-symbols-outlined text-[20px]">content_copy</span>
                    </button>
                    <button className="p-2 hover:bg-white/5 rounded-lg transition-all text-[#ffb4ab] hover:text-red-400">
                      <span className="material-symbols-outlined text-[20px]">delete</span>
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 bg-[#171f33]/20 border border-dashed border-white/10 rounded-2xl flex-wrap gap-4">
                  <p className="font-body-sm text-body-sm text-[#c4c5d9]">Generate a new key for third-party integrations.</p>
                  <button className="px-4 py-2 bg-[#2e5bff]/10 hover:bg-[#2e5bff]/20 text-[#89ceff] rounded-lg font-label-md text-label-md border border-[#2e5bff]/30 transition-all">
                    Create New Key
                  </button>
                </div>
              </div>
            </section>

            {/* Billing Mini-Card */}
            <section className="md:col-span-4 glass-card p-8 rounded-3xl bg-gradient-to-br from-[#2e5bff]/10 to-[#171f33]/40 border border-white/5 overflow-hidden relative text-left">
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <span className="material-symbols-outlined text-[#2e5bff]">credit_card</span>
                    <h3 className="font-label-md text-label-md text-white">Subscription</h3>
                  </div>
                  <div className="space-y-2 mb-8">
                    <h4 className="font-headline-md text-headline-md text-white font-bold">$299<span className="text-[#c4c5d9] font-body-md text-body-md">/mo</span></h4>
                    <p className="font-label-sm text-label-sm text-[#c4c5d9]">Next billing: Dec 12, 2026</p>
                  </div>
                </div>
                
                <button className="w-full py-3 bg-[#b8c3ff] hover:opacity-90 text-[#0b1326] font-bold rounded-xl font-label-md text-label-md transition-all flex items-center justify-center gap-2">
                  Manage Billing
                  <span className="material-symbols-outlined text-[18px]">open_in_new</span>
                </button>
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#2e5bff]/20 blur-[60px] rounded-full"></div>
            </section>
          </div>
        </div>

        {/* Footer */}
        <footer className="w-full py-12 bg-[#060e20] border-t border-white/5 mt-20">
          <div className="max-w-container-max-width mx-auto px-margin-desktop flex flex-col md:flex-row justify-between items-center gap-6">
            <span className="font-label-md text-label-md text-white">Aura AI Settings</span>
            <div className="flex gap-8">
              <a className="font-body-sm text-body-sm text-[#c4c5d9] hover:text-white hover:underline transition-opacity duration-200" href="#">Privacy Policy</a>
              <a className="font-body-sm text-body-sm text-[#c4c5d9] hover:text-white hover:underline transition-opacity duration-200" href="#">Terms of Service</a>
              <a className="font-body-sm text-body-sm text-[#c4c5d9] hover:text-white hover:underline transition-opacity duration-200" href="#">Status</a>
              <a className="font-body-sm text-body-sm text-[#c4c5d9] hover:text-white hover:underline transition-opacity duration-200" href="#">Twitter</a>
            </div>
            <p className="font-body-sm text-body-sm text-[#c4c5d9]">© 2026 Aura AI. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
