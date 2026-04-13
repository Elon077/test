import React, { useState, Suspense, lazy, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, Lock, Link as LinkIcon, Users, Star, Tag, Key, 
  ArrowLeft, X, Code, Briefcase, ChevronRight, Home, Loader2
} from 'lucide-react';

const Spline = lazy(() => import('@splinetool/react-spline'));
import LineWaves from './LineWaves';
import BorderGlow from './BorderGlow';
import TextRotate from './TextRotate';

export const StudioPage = ({ onClose }: { onClose: () => void }) => {
  type Step = 'selection' | 'client-auth' | 'developer-form' | 'otp';

  const [step, setStep] = useState<Step>('selection');
  const [clientMode, setClientMode] = useState<'login' | 'signup'>('login');
  const [userType, setUserType] = useState<'client' | 'developer' | null>(null);
  
  // Spline logic
  const splineRef = useRef<any>(null);
  
  function onSplineLoad(splineApp: any) {
    console.log('Spline Model Loaded');
    splineRef.current = splineApp;
    
    // Force global interaction
    try {
      if (splineApp.setEventsTarget) {
        // Explicitly set to window to capture all mouse movements
        splineApp.setEventsTarget(window);
      }
    } catch (e) {
      console.warn('Spline API error:', e);
    }
  }

  useEffect(() => {
    let frameId: number;
    const rotate = () => {
      if (splineRef.current) {
        const obj = splineRef.current.findObjectByName('Scene') || 
                    splineRef.current.findObjectById('0') ||
                    splineRef.current.findObjectByName('Group');
        
        if (obj) {
          obj.rotation.y += 0.005;
        }
      }
      frameId = requestAnimationFrame(rotate);
    };
    frameId = requestAnimationFrame(rotate);
    return () => cancelAnimationFrame(frameId);
  }, []);

  // Form states
  const [devForm, setDevForm] = useState({
    email: '',
    extensionLink: '',
    popularity: '',
    rating: '',
    category: '',
    inviteCode: ''
  });

  const [devErrors, setDevErrors] = useState<Record<string, string>>({});

  const [clientForm, setClientForm] = useState({
    email: '',
    password: ''
  });
  
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});

  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  const validateDevForm = () => {
    const errors: Record<string, string> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
    const numberRegex = /^\d+$/;
    const ratingRegex = /^([0-4](\.\d+)?|5(\.0+)?)$/;
    const inviteRegex = /^[A-Z0-9]{6,10}$/i;

    if (!emailRegex.test(devForm.email)) errors.email = "Invalid email address";
    if (!urlRegex.test(devForm.extensionLink)) errors.extensionLink = "Invalid URL";
    if (!numberRegex.test(devForm.popularity)) errors.popularity = "Must be a valid number";
    if (!ratingRegex.test(devForm.rating)) errors.rating = "Must be between 0 and 5";
    if (!devForm.category) errors.category = "Category is required";
    if (devForm.inviteCode && !inviteRegex.test(devForm.inviteCode)) errors.inviteCode = "Invalid invite code format";

    setDevErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateClientForm = () => {
    const errors: Record<string, string> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(clientForm.email)) errors.email = "Invalid email address";
    if (clientForm.password.length < 6) errors.password = "Password must be at least 6 characters";
    
    setClientErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleBack = () => {
    if (step === 'otp') {
      setStep(userType === 'developer' ? 'developer-form' : 'client-auth');
    } else {
      setStep('selection');
      setUserType(null);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[150] bg-[#050505] text-white overflow-hidden font-sans"
    >
      <div className="absolute inset-0 z-0 pointer-events-none">
        <LineWaves 
          color1="#ff0000" 
          color2="#ff4d00" 
          color3="#cc0033" 
          brightness={0.8}
          warpIntensity={1.5}
          speed={0.2}
          enableMouseInteraction={true}
        />
      </div>
      
      {/* Global Navigation */}
      <div className="absolute top-0 left-0 w-full p-6 z-[200] flex justify-between items-center pointer-events-none">
        <button 
          onClick={onClose} 
          className="pointer-events-auto flex items-center gap-2 text-white/50 hover:text-white transition-colors bg-black/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 hover:bg-white/10"
        >
          <Home className="w-4 h-4" />
          <span className="text-sm font-medium">Back to Home</span>
        </button>
      </div>

      {/* Main Layout Grid */}
      <div className="relative z-40 w-full h-full max-w-6xl mx-auto px-6 flex items-center justify-center">
        
        <BorderGlow
          className="w-full"
          glowColor="0 100 50"
          backgroundColor="rgba(10, 10, 10, 0.4)"
          colors={['#ff0000', '#ff4d00', '#cc0033']}
          fillOpacity={0.2}
          animated={true}
        >
          <motion.div 
            layout
            className="relative w-full flex flex-col lg:flex-row bg-black/40 backdrop-blur-3xl rounded-3xl overflow-hidden"
            style={{ boxShadow: '0 30px 60px -12px rgba(0,0,0,0.8), inset 0 1px 0 0 rgba(255,255,255,0.1), inset 0 0 20px 0 rgba(255,255,255,0.02)' }}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Shared Spline Background Layer */}
            <div className="absolute inset-0 z-0 opacity-60">
               <Suspense fallback={
                 <div className="w-full h-full flex items-center justify-center bg-black/20">
                   <Loader2 className="w-8 h-8 text-red-600 animate-spin" />
                 </div>
               }>
                 <Spline 
                   scene="/scene.splinecode" 
                   onLoad={onSplineLoad}
                   eventsTarget="global"
                   background="transparent"
                   style={{ width: '100%', height: '100%', pointerEvents: 'auto' }}
                 />
               </Suspense>
            </div>

            {/* Left Column - Text Overlay Section */}
            <div className="hidden lg:flex flex-1 relative z-10 border-r border-white/[0.08] items-center justify-center overflow-hidden pointer-events-none">
               <div className="text-center p-12">
                  <motion.h3 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="text-3xl font-light text-white mb-4 drop-shadow-2xl"
                  >
                    Creation Studio
                  </motion.h3>
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="text-white/50 text-sm tracking-wide uppercase"
                  >
                    Build the future
                  </motion.p>
               </div>
            </div>

            {/* Right Column - Form Content */}
            <div className="w-full lg:w-[480px] relative z-20 flex flex-col bg-black/20 backdrop-blur-md">
              {/* Top Navigation Bar inside card */}
              <div className="absolute top-0 left-0 right-0 h-16 flex items-center justify-between px-6 z-50">
                {step !== 'selection' ? (
                  <button onClick={handleBack} className="p-2 -ml-2 text-white/40 hover:text-white transition-colors rounded-full hover:bg-white/[0.05]">
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                ) : <div />}
                <button onClick={onClose} className="p-2 -mr-2 text-white/40 hover:text-white transition-colors rounded-full hover:bg-white/[0.05]">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative z-10 p-8 pt-16 sm:p-10 sm:pt-16">
                <AnimatePresence mode="wait">
                  {step === 'selection' && (
                    <motion.div 
                      key="selection"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    >
                      <div className="mb-8">
                        <h2 className="text-2xl font-semibold tracking-tight text-white mb-2 flex items-center gap-2">
                          Welcome to 
                          <TextRotate
                            texts={["Studio", "Future", "Creation", "Magic"]}
                            mainClassName="text-white px-2 bg-red-600/80 overflow-hidden py-0.5 rounded-lg"
                            staggerFrom={"last"}
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            exit={{ y: "-120%" }}
                            staggerDuration={0.025}
                            transition={{ type: "spring", damping: 30, stiffness: 400 }}
                            rotationInterval={2000}
                          />
                        </h2>
                        <p className="text-sm text-white/50">Select your account type to continue.</p>
                      </div>
                      
                      <div className="flex flex-col gap-3">
                        <button 
                          onClick={() => { setUserType('developer'); setStep('developer-form'); }} 
                          className="w-full p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] hover:border-white/[0.1] transition-all group flex items-center text-left"
                        >
                          <div className="w-10 h-10 rounded-full bg-white/[0.05] flex items-center justify-center mr-4 group-hover:bg-white/[0.1] transition-colors">
                            <Code className="w-5 h-5 text-white/70 group-hover:text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="text-sm font-medium text-white mb-0.5">Developer</div>
                            <div className="text-xs text-white/40">Publish and monetize extensions</div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-white/20 group-hover:text-white/50 transition-colors" />
                        </button>
                        
                        <button 
                          onClick={() => { setUserType('client'); setStep('client-auth'); }} 
                          className="w-full p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] hover:border-white/[0.1] transition-all group flex items-center text-left"
                        >
                          <div className="w-10 h-10 rounded-full bg-white/[0.05] flex items-center justify-center mr-4 group-hover:bg-white/[0.1] transition-colors">
                            <Briefcase className="w-5 h-5 text-white/70 group-hover:text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="text-sm font-medium text-white mb-0.5">Client</div>
                            <div className="text-xs text-white/40">Advertise and manage products</div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-white/20 group-hover:text-white/50 transition-colors" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 'client-auth' && (
                    <motion.div 
                      key="client-auth"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    >
                      <div className="mb-8">
                        <h2 className="text-2xl font-semibold tracking-tight text-white mb-2">
                          {clientMode === 'login' ? 'Sign in to Studio' : 'Create an account'}
                        </h2>
                        <p className="text-sm text-white/50">Enter your credentials to access your dashboard.</p>
                      </div>
                      
                      <div className="flex flex-col gap-4">
                        <div>
                          <div className="relative">
                            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                            <input 
                              type="email" 
                              placeholder="Email address" 
                              value={clientForm.email} 
                              onChange={e => setClientForm({...clientForm, email: e.target.value})} 
                              className={`w-full bg-white/[0.02] border ${clientErrors.email ? 'border-red-500/50' : 'border-white/[0.08]'} rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-red-500/50 focus:bg-white/[0.04] transition-all outline-none`} 
                            />
                          </div>
                          {clientErrors.email && <span className="text-red-400 text-[10px] ml-1 mt-1 block">{clientErrors.email}</span>}
                        </div>

                        <div>
                          <div className="relative">
                            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                            <input 
                              type="password" 
                              placeholder="Password" 
                              value={clientForm.password} 
                              onChange={e => setClientForm({...clientForm, password: e.target.value})} 
                              className={`w-full bg-white/[0.02] border ${clientErrors.password ? 'border-red-500/50' : 'border-white/[0.08]'} rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-red-500/50 focus:bg-white/[0.04] transition-all outline-none`} 
                            />
                          </div>
                          {clientErrors.password && <span className="text-red-400 text-[10px] ml-1 mt-1 block">{clientErrors.password}</span>}
                        </div>
                        
                        <button 
                          onClick={() => { if(validateClientForm()) setStep('otp'); }} 
                          className="w-full bg-red-600 hover:bg-red-500 text-white font-medium py-3 rounded-xl transition-colors text-sm mt-2 shadow-[0_0_15px_rgba(220,38,38,0.2)]"
                        >
                          {clientMode === 'login' ? 'Sign In' : 'Sign Up'}
                        </button>
                        
                        <button 
                          onClick={() => setClientMode(m => m === 'login' ? 'signup' : 'login')} 
                          className="text-xs text-white/40 hover:text-white mt-4 text-center transition-colors"
                        >
                          {clientMode === 'login' ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 'developer-form' && (
                    <motion.div 
                      key="developer-form"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    >
                      <div className="mb-6">
                        <h2 className="text-2xl font-semibold tracking-tight text-white mb-2">Developer Application</h2>
                        <p className="text-sm text-white/50">Tell us about the extension you're building.</p>
                      </div>
                      
                      <div className="flex flex-col gap-3">
                        <div>
                          <div className="relative">
                            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                            <input 
                              type="email" 
                              placeholder="Email address" 
                              value={devForm.email} 
                              onChange={e => setDevForm({...devForm, email: e.target.value})} 
                              className={`w-full bg-white/[0.02] border ${devErrors.email ? 'border-red-500/50' : 'border-white/[0.08]'} rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-red-500/50 focus:bg-white/[0.04] transition-all outline-none`} 
                            />
                          </div>
                          {devErrors.email && <span className="text-red-400 text-[10px] ml-1 mt-1 block">{devErrors.email}</span>}
                        </div>
                        
                        <div>
                          <div className="relative">
                            <LinkIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                            <input 
                              type="text" 
                              placeholder="Extension Link (URL)" 
                              value={devForm.extensionLink} 
                              onChange={e => setDevForm({...devForm, extensionLink: e.target.value})} 
                              className={`w-full bg-white/[0.02] border ${devErrors.extensionLink ? 'border-red-500/50' : 'border-white/[0.08]'} rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-red-500/50 focus:bg-white/[0.04] transition-all outline-none`} 
                            />
                          </div>
                          {devErrors.extensionLink && <span className="text-red-400 text-[10px] ml-1 mt-1 block">{devErrors.extensionLink}</span>}
                        </div>
                        
                        <div className="flex gap-3">
                          <div className="flex-1">
                            <div className="relative">
                              <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                              <input 
                                type="text" 
                                placeholder="Active Users" 
                                value={devForm.popularity} 
                                onChange={e => setDevForm({...devForm, popularity: e.target.value})} 
                                className={`w-full bg-white/[0.02] border ${devErrors.popularity ? 'border-red-500/50' : 'border-white/[0.08]'} rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-red-500/50 focus:bg-white/[0.04] transition-all outline-none`} 
                              />
                            </div>
                            {devErrors.popularity && <span className="text-red-400 text-[10px] ml-1 mt-1 block">{devErrors.popularity}</span>}
                          </div>
                          <div className="flex-1">
                            <div className="relative">
                              <Star className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                              <input 
                                type="text" 
                                placeholder="Rating (0-5)" 
                                value={devForm.rating} 
                                onChange={e => setDevForm({...devForm, rating: e.target.value})} 
                                className={`w-full bg-white/[0.02] border ${devErrors.rating ? 'border-red-500/50' : 'border-white/[0.08]'} rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-red-500/50 focus:bg-white/[0.04] transition-all outline-none`} 
                              />
                            </div>
                            {devErrors.rating && <span className="text-red-400 text-[10px] ml-1 mt-1 block">{devErrors.rating}</span>}
                          </div>
                        </div>
                        
                        <div>
                          <div className="relative">
                            <Tag className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                            <select 
                              value={devForm.category} 
                              onChange={e => setDevForm({...devForm, category: e.target.value})} 
                              className={`w-full bg-white/[0.02] border ${devErrors.category ? 'border-red-500/50' : 'border-white/[0.08]'} rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:border-red-500/50 focus:bg-white/[0.04] transition-all appearance-none ${devForm.category ? 'text-white' : 'text-white/30'}`}
                            >
                              <option value="" disabled className="text-black">Select Category</option>
                              <option value="productivity" className="text-black">Productivity</option>
                              <option value="developer_tools" className="text-black">Developer Tools</option>
                              <option value="shopping" className="text-black">Shopping</option>
                              <option value="social" className="text-black">Social & Communication</option>
                              <option value="other" className="text-black">Other</option>
                            </select>
                          </div>
                          {devErrors.category && <span className="text-red-400 text-[10px] ml-1 mt-1 block">{devErrors.category}</span>}
                        </div>
                        
                        <div>
                          <div className="relative">
                            <Key className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                            <input 
                              type="text" 
                              placeholder="Invite Code (Optional)" 
                              value={devForm.inviteCode} 
                              onChange={e => setDevForm({...devForm, inviteCode: e.target.value})} 
                              className={`w-full bg-white/[0.02] border ${devErrors.inviteCode ? 'border-red-500/50' : 'border-white/[0.08]'} rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-red-500/50 focus:bg-white/[0.04] transition-all outline-none`} 
                            />
                          </div>
                          {devErrors.inviteCode && <span className="text-red-400 text-[10px] ml-1 mt-1 block">{devErrors.inviteCode}</span>}
                        </div>
                        
                        <button 
                          onClick={() => { if(validateDevForm()) setStep('otp'); }} 
                          className="w-full bg-red-600 hover:bg-red-500 text-white font-medium py-3 rounded-xl transition-colors text-sm mt-4 shadow-[0_0_15px_rgba(220,38,38,0.2)]"
                        >
                          Submit Application
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 'otp' && (
                    <motion.div 
                      key="otp"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="text-center"
                    >
                      <div className="mb-8">
                        <h2 className="text-2xl font-semibold tracking-tight text-white mb-2">Verify your email</h2>
                        <p className="text-sm text-white/50">We sent a 6-digit code to your email address.</p>
                      </div>
                      
                      <div className="flex justify-center gap-2 sm:gap-3 mb-8">
                        {otp.map((digit, i) => (
                          <input 
                            key={i}
                            id={`otp-${i}`}
                            type="text" 
                            maxLength={1} 
                            value={digit}
                            onChange={(e) => {
                              const newOtp = [...otp];
                              newOtp[i] = e.target.value;
                              setOtp(newOtp);
                              if (e.target.value && i < 5) {
                                document.getElementById(`otp-${i+1}`)?.focus();
                              }
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Backspace' && !digit && i > 0) {
                                document.getElementById(`otp-${i-1}`)?.focus();
                              }
                            }}
                            className="w-10 h-12 sm:w-12 sm:h-14 bg-white/[0.02] border border-white/[0.08] rounded-xl text-center text-xl font-medium text-white focus:border-red-500/50 focus:bg-white/[0.05] transition-all outline-none" 
                          />
                        ))}
                      </div>
                      
                      <button 
                        onClick={() => { /* Handle verification */ onClose(); }} 
                        className="w-full bg-red-600 hover:bg-red-500 text-white font-medium py-3 rounded-xl transition-colors text-sm shadow-[0_0_15px_rgba(220,38,38,0.2)]"
                      >
                        Verify Account
                      </button>
                      
                      <button className="text-xs text-white/40 hover:text-white mt-6 transition-colors">
                        Didn't receive the code? Click to resend
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Footer Content */}
                <div className="mt-8 pt-8 border-t border-white/[0.08] flex flex-col items-center pb-8 lg:pb-0">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex -space-x-2">
                      <img className="w-8 h-8 rounded-full border-2 border-black/40 object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop" alt="User" />
                      <img className="w-8 h-8 rounded-full border-2 border-black/40 object-cover" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop" alt="User" />
                      <img className="w-8 h-8 rounded-full border-2 border-black/40 object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" alt="User" />
                    </div>
                    <span className="text-sm text-white/60">~ 2k+ Peoples already joined</span>
                  </div>
                  
                  <div className="flex items-center gap-6 text-center">
                    <div>
                      <div className="text-2xl font-light text-white">12</div>
                      <div className="text-[10px] uppercase tracking-wider text-white/40 mt-1">days</div>
                    </div>
                    <div className="w-px h-8 bg-white/[0.1]"></div>
                    <div>
                      <div className="text-2xl font-light text-white">16</div>
                      <div className="text-[10px] uppercase tracking-wider text-white/40 mt-1">hours</div>
                    </div>
                    <div className="w-px h-8 bg-white/[0.1]"></div>
                    <div>
                      <div className="text-2xl font-light text-white">45</div>
                      <div className="text-[10px] uppercase tracking-wider text-white/40 mt-1">minutes</div>
                    </div>
                    <div className="w-px h-8 bg-white/[0.1]"></div>
                    <div>
                      <div className="text-2xl font-light text-white">34</div>
                      <div className="text-[10px] uppercase tracking-wider text-white/40 mt-1">seconds</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </BorderGlow>
      </div>
    </motion.div>
  );
};
