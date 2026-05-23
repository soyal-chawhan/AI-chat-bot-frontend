import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { login, signup } from '../services/api';

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    // Check if redirect mode is specified
    if (router.query.mode === 'signup') {
      setMode('signup');
    } else {
      setMode('login');
    }
  }, [router.query]);

  const switchTab = (newMode) => {
    setErrorMsg('');
    setMode(newMode);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('Please enter both email and password.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      if (mode === 'login') {
        await login(email, password);
      } else {
        await signup(email, password);
      }
      // Successful auth, redirect to dashboard
      router.push('/dashboard');
    } catch (err) {
      setErrorMsg(err.message || 'Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-body-md text-body-md min-h-screen flex flex-col justify-center items-center px-4 bg-[#0b1326] text-[#dae2fd]">
      {/* Antigravity Background Elements */}
      <div className="antigravity-bg"></div>
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px] floating-element" style={{ animationDelay: '0s' }}></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-tertiary/5 blur-[120px] floating-element" style={{ animationDelay: '2s' }}></div>

      {/* Main Container */}
      <main className="w-full max-w-[440px] z-10">
        {/* Logo Branding */}
        <div className="flex flex-col items-center mb-10 text-center">
          <Link href="/">
            <div className="w-12 h-12 bg-[#2e5bff]/20 rounded-xl flex items-center justify-center primary-glow mb-4 cursor-pointer">
              <span className="material-symbols-outlined text-[#89ceff] text-3xl">auto_awesome</span>
            </div>
          </Link>
          <h1 className="font-headline-lg text-headline-lg text-white tracking-tight mb-2">Aura AI</h1>
          <p className="font-body-md text-[#c4c5d9] max-w-[320px]">Effortless intelligence for the modern enterprise developer.</p>
        </div>

        {/* Auth Card */}
        <div className="glass-card rounded-3xl p-8 md:p-10 transition-all duration-500 hover:translate-y-[-4px] bg-[#171f33]/30">
          {/* Tabs */}
          <div className="flex border-b border-white/10 mb-8 relative">
            <button
              className={`flex-1 pb-4 font-label-md text-label-md transition-all relative ${
                mode === 'login' ? 'text-[#89ceff] font-bold tab-active' : 'text-[#c4c5d9] hover:text-white'
              }`}
              id="loginTab"
              onClick={() => switchTab('login')}
            >
              Login
            </button>
            <button
              className={`flex-1 pb-4 font-label-md text-label-md transition-all relative ${
                mode === 'signup' ? 'text-[#89ceff] font-bold tab-active' : 'text-[#c4c5d9] hover:text-white'
              }`}
              id="signupTab"
              onClick={() => switchTab('signup')}
            >
              Sign Up
            </button>
          </div>

          {errorMsg && (
            <div className="mb-6 p-4 rounded-xl bg-[#ffb4ab]/10 border border-[#ffb4ab]/20 text-[#ffb4ab] text-sm text-left">
              {errorMsg}
            </div>
          )}

          {/* Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Email Field */}
            <div className="space-y-2">
              <label className="font-label-sm text-label-sm text-[#c4c5d9] block ml-1 text-left" htmlFor="email">Email Address</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#8e90a2] text-lg transition-colors group-focus-within:text-[#89ceff]">mail</span>
                <input
                  className="w-full bg-[#060e20]/50 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder:text-[#8e90a2]/50 focus:outline-none focus:ring-1 focus:ring-[#2e5bff] focus:border-[#2e5bff] transition-all backdrop-blur-sm"
                  id="email"
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="font-label-sm text-label-sm text-[#c4c5d9] block" htmlFor="password">Password</label>
                {mode === 'login' && (
                  <a className="font-label-sm text-label-sm text-[#89ceff] hover:underline transition-all" href="#">Forgot?</a>
                )}
              </div>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#8e90a2] text-lg transition-colors group-focus-within:text-[#89ceff]">lock</span>
                <input
                  className="w-full bg-[#060e20]/50 border border-white/10 rounded-xl py-3.5 pl-12 pr-12 text-white placeholder:text-[#8e90a2]/50 focus:outline-none focus:ring-1 focus:ring-[#2e5bff] focus:border-[#2e5bff] transition-all backdrop-blur-sm"
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                />
                <button
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8e90a2] hover:text-white transition-colors"
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <span className="material-symbols-outlined text-lg">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            {/* Primary CTA */}
            <button
              className="w-full bg-[#2e5bff] hover:bg-[#2e5bff]/90 text-white font-label-md text-label-md py-4 rounded-xl primary-glow active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              type="submit"
              disabled={loading}
            >
              <span>{loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}</span>
              {!loading && <span className="material-symbols-outlined text-lg">arrow_forward</span>}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-8">
            <div className="h-[1px] flex-1 bg-white/10"></div>
            <span className="font-label-sm text-label-sm text-[#8e90a2]/60">OR CONTINUE WITH</span>
            <div className="h-[1px] flex-1 bg-white/10"></div>
          </div>

          {/* Social Logins */}
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 bg-[#171f33]/40 hover:bg-[#171f33]/80 border border-white/10 rounded-xl py-3.5 transition-all active:scale-[0.98]">
              <img
                alt=""
                className="w-5 h-5 opacity-80"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXot0EJ2woVBg8fBBNHUfo3EoO7g_UP34AYnVoBJDB-SQW2QXMHMP8Y_oYiA8FI6sDuXg0qsHRhBYToIq_4kqT2VROMCEgzENRpCRq2bvV639oN1mpqPGsVLecORO5WOer92aNcgey0hc28WFP0SXyFGvLY6lXW3mWeuuZ2o4bdKI8jZ6jTt-44oCmdOB0Bp5fXJAzX6eTrK4W99atkMYquAk2GiiKDasxzdSBxOIyPcC9wmIG3c6BtRCE0c-rAHmEyu0B2u8DbokS"
              />
              <span className="font-label-md text-label-md text-white font-medium">Google</span>
            </button>
            <button className="flex items-center justify-center gap-3 bg-[#171f33]/40 hover:bg-[#171f33]/80 border border-white/10 rounded-xl py-3.5 transition-all active:scale-[0.98]">
              <span className="material-symbols-outlined text-xl text-white">terminal</span>
              <span className="font-label-md text-label-md text-white font-medium">GitHub</span>
            </button>
          </div>
        </div>

        {/* Footer Info */}
        <p className="text-center mt-8 font-body-sm text-body-sm text-[#8e90a2]/60">
          By continuing, you agree to our <a className="text-[#89ceff] hover:underline" href="#">Terms</a> and <a className="text-[#89ceff] hover:underline" href="#">Privacy Policy</a>.
        </p>
      </main>
    </div>
  );
}
