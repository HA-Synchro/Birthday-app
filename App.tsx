
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Heart, Lock, Unlock, Play, Pause, ExternalLink, Sparkles, Star, Music, MessageCircle } from 'lucide-react';
import { AppSection } from './types';
import { FireConfetti } from './components/Confetti';
import { Typewriter } from './components/Typewriter';
import { InteractiveCake } from './components/InteractiveCake';
import { COMPLIMENTS, TIMELINE_EVENTS, BIRTHDAY_WISHES } from './constants';

const App: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<AppSection>(AppSection.WELCOME);
  const [compliment, setCompliment] = useState(COMPLIMENTS[0]);
  const [showSpecialReason, setShowSpecialReason] = useState(false);
  const [password, setPassword] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isAudioPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log("Audio play blocked by browser"));
      }
      setIsAudioPlaying(!isAudioPlaying);
    }
  };

  const generateCompliment = () => {
    const random = COMPLIMENTS[Math.floor(Math.random() * COMPLIMENTS.length)];
    setCompliment(random);
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '747458') {
      setIsUnlocked(true);
    } else {
      alert("Oops! That's not the secret code. Hint: It's a 6-digit number!");
    }
  };

  const NavButtons = ({ next, prev }: { next?: AppSection, prev?: AppSection }) => (
    <div className="fixed bottom-8 left-0 right-0 flex justify-center gap-6 px-4 z-50">
      {prev && (
        <button
          onClick={() => setCurrentSection(prev)}
          className="flex items-center gap-2 px-6 py-3 bg-white/90 backdrop-blur-md text-sky-600 rounded-full border border-sky-200 shadow-lg hover:bg-sky-100 transition-all font-bold"
        >
          <ChevronLeft size={20} /> Back
        </button>
      )}
      {next && (
        <button
          onClick={() => setCurrentSection(next)}
          className="flex items-center gap-2 px-8 py-3 bg-sky-500 text-white rounded-full shadow-lg hover:bg-sky-600 transition-all font-bold group"
        >
          Next <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-sky-100 text-slate-800 selection:bg-sky-200 selection:text-sky-900">
      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-30">
        <div className="absolute top-20 left-10 w-64 h-64 bg-sky-200 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-sky-300 rounded-full blur-3xl"></div>
      </div>

      {/* Floating Elements (Visual Decoration) */}
      <div className="fixed inset-0 pointer-events-none z-10">
        <motion.div 
          animate={{ y: [0, -20, 0] }} 
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-10 right-[10%] text-sky-400"
        >
          <Sparkles size={40} />
        </motion.div>
        <motion.div 
          animate={{ y: [0, 20, 0] }} 
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute bottom-20 left-[5%] text-sky-300"
        >
          <Heart size={30} fill="currentColor" />
        </motion.div>
      </div>

      {/* Audio Controller */}
      <div className="fixed top-6 right-6 z-50">
        <button 
          onClick={toggleAudio}
          className="w-12 h-12 bg-white/80 backdrop-blur-md rounded-full shadow-lg border border-sky-100 flex items-center justify-center text-sky-600 hover:scale-110 transition-transform"
        >
          {isAudioPlaying ? <Pause size={24} /> : <Play size={24} />}
        </button>
        <audio 
          ref={audioRef}
          src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" 
          loop 
        />
      </div>

      <AnimatePresence mode="wait">
        {/* 1. Welcome Screen */}
        {currentSection === AppSection.WELCOME && (
          <motion.section
            key="welcome"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="flex flex-col items-center justify-center min-h-screen text-center px-4"
          >
            <FireConfetti />
            <motion.div
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              className="relative"
            >
              <div className="absolute -top-20 -left-10 text-sky-300 animate-bounce">🎈</div>
              <div className="absolute -top-10 -right-10 text-pink-300 animate-bounce [animation-delay:1s]">🎈</div>
              <h1 className="text-6xl md:text-8xl font-accent text-sky-600 drop-shadow-sm mb-4">
                Happy Birthday, <br />
                <span className="text-sky-400">Bladey!</span>
              </h1>
              <p className="text-xl text-sky-800 font-medium max-w-lg mx-auto leading-relaxed italic">
                "Born on Valentine’s Day... no wonder you’re made of love."
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-12 p-6 bg-white/60 backdrop-blur-md rounded-2xl border border-sky-100 shadow-xl max-w-md"
            >
              <p className="text-sky-700 italic">Click the play button in the corner for a little birthday vibe! 🎵</p>
            </motion.div>

            <NavButtons next={AppSection.MESSAGE} />
          </motion.section>
        )}

        {/* 2. Personal Message Section */}
        {currentSection === AppSection.MESSAGE && (
          <motion.section
            key="message"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="max-w-4xl mx-auto py-24 px-6 mb-24"
          >
            <div className="bg-white/90 backdrop-blur-lg rounded-[2rem] p-8 md:p-12 shadow-2xl border border-sky-50 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 text-sky-100 opacity-10 -mr-12 -mt-12 pointer-events-none -z-10">
                <Heart size={280} fill="currentColor" />
              </div>

              <h2 className="text-4xl font-handwritten text-sky-600 mb-8 relative z-10">Dear Bladey,</h2>
              
              <div className="space-y-6 text-lg text-slate-700 leading-relaxed font-medium relative z-10">
                <div className="min-h-[140px] px-2">
                  <Typewriter text="I wanted to write you something as special as you are. It's been an incredible 7 months since our paths first crossed during that chaotic merger of Mafians and Cosmic Cafe... looking back, it was the best thing that could've happened." />
                </div>
                
                <div className="mt-16">
                  <h3 className="text-2xl font-bold text-sky-800 mb-10 flex items-center gap-2">
                    <Sparkles size={24} className="text-sky-500" /> Our Timeline
                  </h3>
                  <div className="space-y-14 border-l-2 border-sky-200 ml-6 pl-12 relative">
                    {TIMELINE_EVENTS.map((event, i) => (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.2 }}
                        className="relative z-10"
                      >
                        <div className="absolute -left-[60px] top-0 bg-white p-3 rounded-full border-2 border-sky-200 shadow-md">
                          {event.icon}
                        </div>
                        <span className="text-xs font-bold text-sky-400 uppercase tracking-widest bg-sky-50 px-2 py-1 rounded-md">{event.month}</span>
                        <h4 className="text-xl font-bold text-slate-800 mt-2">{event.title}</h4>
                        <p className="text-slate-600 mt-2 leading-relaxed">{event.description}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="mt-16 bg-sky-50/70 p-8 rounded-[2rem] border border-sky-100 shadow-inner">
                  <h3 className="text-2xl font-bold text-sky-800 mb-4">My Wish for You</h3>
                  <p className="italic text-slate-700 leading-relaxed">
                    "May Allah always keep your heart happy, and may no harmful words or actions ever reach it. 
                    May your life be long and filled with happiness and success, and with inner peace. 
                    May Allah keep you strong in difficult times, and may Allah give you everything you want 
                    and make difficult times easy for you. Ameen."
                  </p>
                </div>
              </div>
            </div>
            
            <NavButtons prev={AppSection.WELCOME} next={AppSection.INTERACTIVE} />
          </motion.section>
        )}

        {/* 3. Interactive Fun */}
        {currentSection === AppSection.INTERACTIVE && (
          <motion.section
            key="interactive"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="max-w-4xl mx-auto py-24 px-6 text-center mb-24"
          >
            <h2 className="text-4xl font-accent text-sky-600 mb-12">Let's Celebrate! 🥳</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              {/* Cake Section */}
              <InteractiveCake />

              {/* Compliments & Reasons */}
              <div className="space-y-6">
                <div className="p-8 bg-sky-500 rounded-3xl text-white shadow-xl">
                  <h3 className="text-2xl font-bold mb-4 flex items-center justify-center gap-2">
                    <Star fill="white" size={24} /> Quick Compliment
                  </h3>
                  <p className="text-xl font-medium min-h-[4rem] flex items-center justify-center italic">
                    "{compliment}"
                  </p>
                  <button 
                    onClick={generateCompliment}
                    className="mt-6 px-6 py-2 bg-white text-sky-600 rounded-full font-bold hover:bg-sky-50 transition-colors shadow-lg"
                  >
                    Another one? 🎲
                  </button>
                </div>

                <div className="p-8 bg-white border-2 border-pink-100 rounded-3xl shadow-xl">
                   <h3 className="text-2xl font-bold text-pink-600 mb-4 flex items-center justify-center gap-2">
                    <Heart fill="#db2777" size={24} /> Why You're Special
                  </h3>
                  <button 
                    onClick={() => setShowSpecialReason(!showSpecialReason)}
                    className="px-8 py-3 bg-pink-500 text-white rounded-full font-bold hover:bg-pink-600 transition-all shadow-md active:scale-95"
                  >
                    {showSpecialReason ? "Hide the reasons" : "Reasons Why You’re Awesome 💖"}
                  </button>
                  <AnimatePresence>
                    {showSpecialReason && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="mt-6 text-slate-700 leading-relaxed text-left border-t border-pink-50 pt-4">
                          "Because he filled my heart with happiness every time I was sad; he is one of the best people I've ever met, and he has a special place in my heart; he deserves all the beautiful things and love in the world."
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            <NavButtons prev={AppSection.MESSAGE} next={AppSection.SECRET} />
          </motion.section>
        )}

        {/* 4. Secret Page */}
        {currentSection === AppSection.SECRET && (
          <motion.section
            key="secret"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-6xl mx-auto py-24 px-6"
          >
            {!isUnlocked ? (
              <div className="max-w-md mx-auto text-center py-20 px-8 bg-white/80 backdrop-blur-xl rounded-[2.5rem] shadow-2xl border-4 border-sky-100">
                <div className="w-20 h-20 bg-sky-100 text-sky-600 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
                  <Lock size={40} />
                </div>
                <h2 className="text-3xl font-bold text-sky-900 mb-4">Secret Surprise</h2>
                <p className="text-slate-600 mb-8">Enter the secret numeric code to reveal the birthday wishes!</p>
                <form onSubmit={handleUnlock} className="space-y-4">
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Type code here..."
                    className="w-full px-6 py-4 rounded-2xl border-2 border-sky-100 focus:border-sky-500 focus:outline-none text-center text-2xl font-bold text-sky-700"
                  />
                  <button 
                    type="submit"
                    className="w-full py-4 bg-sky-600 text-white rounded-2xl font-bold text-lg hover:bg-sky-700 transition-all shadow-xl flex items-center justify-center gap-2"
                  >
                    <Unlock size={20} /> Unlock Surprise
                  </button>
                </form>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-16 mb-32"
              >
                <div className="text-center">
                  <h2 className="text-5xl font-accent text-sky-600 mb-4">You found the Secret! 🌟</h2>
                  <p className="text-sky-800 text-lg">A special collection of wishes and vibes just for you.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                  {/* Left Column: Music & Info */}
                  <div className="lg:col-span-4 space-y-8">
                    <div className="space-y-6">
                      <h3 className="text-2xl font-bold text-sky-900 flex items-center gap-2">
                        <Music className="text-sky-500" /> Curated Vibes
                      </h3>
                      <div className="flex flex-col gap-4">
                        <a 
                          href="https://open.spotify.com/playlist/19Ob4teEp0HOIUKkrd0bLZ?si=fc2e984cbfa547f9&pt=ea2ff4094a5bfd5893014a781968e7dc" 
                          target="_blank" 
                          className="group flex items-center gap-4 p-4 bg-emerald-50 rounded-2xl border border-emerald-100 hover:bg-emerald-100 transition-all shadow-md"
                        >
                          <div className="w-12 h-12 bg-emerald-500 text-white rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Play fill="white" size={18} />
                          </div>
                          <div>
                            <p className="text-emerald-900 font-bold">Birthday Playlist</p>
                            <p className="text-emerald-700 text-xs flex items-center gap-1">Open Spotify <ExternalLink size={12} /></p>
                          </div>
                        </a>
                        <a 
                          href="https://open.spotify.com/artist/2cjQTf2J5yCaNY8qHpW855?si=PO0FUCrnSSSaKsq4m72ikw" 
                          target="_blank" 
                          className="group flex items-center gap-4 p-4 bg-sky-50 rounded-2xl border border-sky-100 hover:bg-sky-100 transition-all shadow-md"
                        >
                          <div className="w-12 h-12 bg-sky-500 text-white rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Music fill="white" size={18} />
                          </div>
                          <div>
                            <p className="text-sky-900 font-bold">Favorite Artist</p>
                            <p className="text-sky-700 text-xs flex items-center gap-1">View Artist <ExternalLink size={12} /></p>
                          </div>
                        </a>
                      </div>
                    </div>

                    <div className="bg-white/40 p-6 rounded-3xl border border-sky-100">
                      <p className="text-sky-800 italic font-medium">"These messages were collected from your closest friends in the server. You mean a lot to all of us, Bladey."</p>
                    </div>
                  </div>

                  {/* Right Column: Birthday Wishes */}
                  <div className="lg:col-span-8 space-y-8">
                    <h3 className="text-2xl font-bold text-sky-900 flex items-center gap-2">
                      <MessageCircle className="text-sky-500" /> Birthday Wishes
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
                      {BIRTHDAY_WISHES.map((wish, i) => (
                        <motion.div 
                          key={i}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 }}
                          className={`p-6 rounded-3xl border shadow-lg bg-white relative overflow-hidden group hover:shadow-xl transition-all ${
                            wish.color === 'sky' ? 'border-sky-100' : 
                            wish.color === 'pink' ? 'border-pink-100' : 'border-slate-100'
                          }`}
                        >
                          {/* Accent bar */}
                          <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                            wish.color === 'sky' ? 'bg-sky-400' : 
                            wish.color === 'pink' ? 'bg-pink-400' : 'bg-slate-400'
                          }`} />
                          
                          <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-3">
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-sm ${
                                wish.color === 'sky' ? 'bg-sky-400' : 
                                wish.color === 'pink' ? 'bg-pink-400' : 'bg-slate-400'
                              }`}>
                                {wish.sender[0]}
                              </div>
                              <div>
                                <h4 className="font-bold text-slate-800 flex items-center gap-2">
                                  {wish.sender} 
                                  {wish.sender === 'Felix' && <span className="bg-green-100 text-green-600 text-[10px] px-1.5 py-0.5 rounded uppercase font-bold tracking-tighter">GRAS</span>}
                                </h4>
                                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">{wish.time}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="text-slate-700 whitespace-pre-wrap leading-relaxed font-medium">
                            {wish.content}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="text-center py-20 border-t border-sky-100 mt-20">
                  <h3 className="text-4xl font-handwritten text-sky-600 mb-4">Happy Birthday once again, Bladey!</h3>
                  <p className="text-sky-800 text-xl font-medium italic">You deserve all the love in the world. ❤️</p>
                </div>
              </motion.div>
            )}
            
            <NavButtons prev={AppSection.INTERACTIVE} />
          </motion.section>
        )}
      </AnimatePresence>

      <footer className="fixed bottom-0 left-0 right-0 py-4 text-center text-xs text-sky-400 font-medium pointer-events-none z-0">
        Made with ❤️ for Bladey's Birthday
      </footer>
    </div>
  );
};

export default App;
