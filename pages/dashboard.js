import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import SideBar from '../components/SideBar';
import io from 'socket.io-client';

export default function DashboardPage() {
  const router = useRouter();
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: "Hello, Alex. I've finished analyzing the neural network architecture you uploaded earlier. There seems to be a significant bottleneck in the attention mechanism during the third layer. Would you like me to propose an optimized weight distribution or visualize the current gradient flow?",
      time: 'Delivered • 2m ago',
    },
    {
      sender: 'user',
      text: "Let's go with the visualization first. I want to see exactly where the gradients are vanishing. Can we use a heatmap for the attention heads?",
      time: 'Delivered • 2m ago',
    },
  ]);

  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeModel, setActiveModel] = useState('Aura-4 Turbo');
  const chatEndRef = useRef(null);
  const socketRef = useRef(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/auth');
      return;
    }

    // Connect to Socket.io backend
    const socket = io(process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:5000', {
      auth: { token }
    });
    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('Connected to socket server');
    });

    // Listen for incoming AI responses in real-time
    socket.on('ai_response', (data) => {
      setIsTyping(false);
      setMessages((prev) => {
        // If message chunk belongs to the last message, update it, otherwise create a new one
        const lastMsg = prev[prev.length - 1];
        if (lastMsg && lastMsg.sender === 'ai' && lastMsg.streaming) {
          const updated = [...prev];
          updated[updated.length - 1] = {
            ...lastMsg,
            text: lastMsg.text + data.text,
            streaming: data.streaming
          };
          return updated;
        } else {
          return [
            ...prev,
            {
              sender: 'ai',
              text: data.text,
              time: 'Just now',
              streaming: data.streaming
            }
          ];
        }
      });
    });

    socket.on('error', (err) => {
      console.error('Socket error:', err);
    });

    return () => {
      if (socketRef.current) socketRef.current.disconnect();
    };
  }, []);

  useEffect(() => {
    // Scroll to bottom whenever messages change
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (e) => {
    if (e) e.preventDefault();
    if (!inputVal.trim()) return;

    const userMsg = inputVal;
    setInputVal('');

    // Append user message immediately
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: userMsg, time: 'Just now' }
    ]);

    setIsTyping(true);

    // Emit message to backend via Socket.io
    if (socketRef.current) {
      socketRef.current.emit('user_message', {
        text: userMsg,
        model: activeModel
      });
    } else {
      // Simulate static response if socket isn't connected yet
      setTimeout(() => {
        setIsTyping(false);
        setMessages((prev) => [
          ...prev,
          {
            sender: 'ai',
            text: `I received your message: "${userMsg}". We are currently simulating responses while the Socket.io server authenticates.`,
            time: 'Just now'
          }
        ]);
      }, 1000);
    }
  };

  const triggerQuickAction = (action) => {
    setInputVal(action);
  };

  return (
    <div className="bg-[#0b1326] text-[#dae2fd] font-body-md overflow-hidden selection:bg-[#2e5bff]/30 h-screen w-full flex">
      {/* SideBar Component */}
      <SideBar />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative h-screen bg-[#0b1326]">
        {/* Chat Header */}
        <header className="h-16 flex items-center justify-between px-6 bg-[#131b2e]/50 border-b border-white/5 z-30">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#222a3d] flex items-center justify-center">
              <span className="material-symbols-outlined text-[#2e5bff] text-[20px]">bolt</span>
            </div>
            <div>
              <h1 className="font-headline-md text-body-lg font-bold text-white">{activeModel}</h1>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-[10px] text-[#c4c5d9] uppercase tracking-widest font-medium">System Active</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-white/5 rounded-full text-[#c4c5d9] transition-all hover:text-white">
              <span className="material-symbols-outlined">search</span>
            </button>
            <button className="p-2 hover:bg-white/5 rounded-full text-[#c4c5d9] transition-all hover:text-white">
              <span className="material-symbols-outlined">share</span>
            </button>
          </div>
        </header>

        {/* Conversation Thread */}
        <section className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-hide space-y-8 pb-32">
          <div className="max-w-3xl mx-auto space-y-12">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex gap-6 group ${msg.sender === 'user' ? 'flex-row-reverse text-right' : 'text-left'}`}>
                <div className="flex-shrink-0 mt-1">
                  {msg.sender === 'ai' ? (
                    <div className="w-8 h-8 rounded-lg bg-[#2e5bff] flex items-center justify-center text-white shadow-[0px_0px_15px_rgba(46,91,255,0.4)]">
                      <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                    </div>
                  ) : (
                    <img
                      className="w-8 h-8 rounded-full border border-[#2e5bff]/20"
                      alt="User Profile"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxA8vyyw1aDMAvBRxWd16Fw52EDAS9gxcJnMa7j6xz3hxSWfbhVOXPp5d0z3qF3OKiDaSgs9g775spmkNz2zMpXzIb_XedL-sqqvcE6VOsCKjugYC__xbIwgjWQFon3OQz3R_tkqTZ1pfHMUU9F4XmT0FJOsHbP_BlRMohCEXqY3aZcrkj83l0w0V-8AH3di_xRQLIRBGNfVUuoNCIdPRDC_c1PDXEef5J6bixMmHjPlqEesDAoF2sOOaRYMwMYMHSF4iRI9K2DtlY"
                    />
                  )}
                </div>

                <div className={`flex-1 space-y-4 ${msg.sender === 'user' ? 'flex flex-col items-end' : ''}`}>
                  <div className={`p-6 rounded-2xl rounded-tl-none relative transition-transform hover:translate-y-[-2px] ${
                    msg.sender === 'user'
                      ? 'bg-[#2e5bff] text-white text-left max-w-[80%]'
                      : 'message-bubble-ai text-white max-w-[85%]'
                  }`}>
                    <p className="text-body-md leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  </div>
                  <p className="text-[10px] text-[#8e90a2] uppercase tracking-widest px-1">{msg.time}</p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-6 text-left">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-8 h-8 rounded-lg bg-[#2e5bff] flex items-center justify-center text-white animate-pulse">
                    <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="message-bubble-ai p-6 rounded-2xl rounded-tl-none inline-block max-w-[85%]">
                    <div className="flex items-center gap-1.5 py-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#89ceff] animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-[#89ceff] animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-[#89ceff] animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
        </section>

        {/* Prompt Input Fixed Area */}
        <footer className="absolute bottom-0 left-0 right-0 p-6 md:p-8 z-40 bg-gradient-to-t from-[#0b1326] via-[#0b1326]/90 to-transparent">
          <div className="max-w-3xl mx-auto">
            <div className="glass-panel rounded-2xl p-2 shadow-2xl relative group ring-1 ring-white/5 focus-within:ring-[#2e5bff]/40 transition-all bg-[#171f33]/40">
              {/* Input Bar */}
              <form onSubmit={handleSendMessage} className="flex items-end gap-2">
                <button type="button" className="p-3 text-[#c4c5d9] hover:text-[#2e5bff] transition-colors hover:bg-white/5 rounded-xl">
                  <span className="material-symbols-outlined">attach_file</span>
                </button>
                <textarea
                  className="flex-1 bg-transparent border-0 focus:ring-0 text-body-md py-3 px-2 resize-none max-h-40 scrollbar-hide text-white placeholder:text-[#c4c5d9]/50 outline-none"
                  placeholder="Message Aura AI..."
                  rows="1"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                />
                <div className="flex items-center gap-2 pr-2 pb-1.5">
                  <button type="button" className="p-2 text-[#c4c5d9] hover:text-[#2e5bff] transition-colors hover:bg-white/5 rounded-xl">
                    <span className="material-symbols-outlined">mic</span>
                  </button>
                  <button
                    type="submit"
                    className="w-10 h-10 rounded-xl bg-[#2e5bff] text-white flex items-center justify-center shadow-[0px_0px_15px_rgba(46,91,255,0.4)] active:scale-95 transition-all"
                  >
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>send</span>
                  </button>
                </div>
              </form>

              {/* Quick Actions Floating Above (Contextual) */}
              <div className="absolute -top-12 left-0 flex gap-2 overflow-x-auto scrollbar-hide pb-2 w-full px-1">
                <button
                  onClick={() => triggerQuickAction('Explain quantum computing logic')}
                  className="whitespace-nowrap px-3 py-1.5 rounded-full glass-panel text-[11px] font-label-md text-[#c4c5d9] hover:text-[#2e5bff] hover:border-[#2e5bff]/30 transition-all bg-[#171f33]/60"
                >
                  Explain logic
                </button>
                <button
                  onClick={() => triggerQuickAction('Debug my React Server Actions component')}
                  className="whitespace-nowrap px-3 py-1.5 rounded-full glass-panel text-[11px] font-label-md text-[#c4c5d9] hover:text-[#2e5bff] hover:border-[#2e5bff]/30 transition-all bg-[#171f33]/60"
                >
                  Debug code
                </button>
                <button
                  onClick={() => triggerQuickAction('Summarize the attention bottleneck pattern')}
                  className="whitespace-nowrap px-3 py-1.5 rounded-full glass-panel text-[11px] font-label-md text-[#c4c5d9] hover:text-[#2e5bff] hover:border-[#2e5bff]/30 transition-all bg-[#171f33]/60"
                >
                  Summarize
                </button>
              </div>
            </div>
            <p className="text-center mt-3 text-[10px] text-[#c4c5d9]/40 tracking-wider">
              Aura AI may generate inaccurate information. Built for high-performance intelligence.
            </p>
          </div>
        </footer>

        {/* Floating Background Accents */}
        <div className="absolute top-1/4 -right-20 w-64 h-64 bg-[#2e5bff]/5 blur-[120px] rounded-full -z-10 animate-pulse"></div>
        <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-[#cf9961]/5 blur-[150px] rounded-full -z-10"></div>
      </main>
    </div>
  );
}
