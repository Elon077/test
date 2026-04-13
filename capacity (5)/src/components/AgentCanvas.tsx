import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

const tabs = [
  {
    id: "explore",
    title: "Explore Agent Canvas",
    desc: "Discover the fastest way to build, govern, and scale enterprise AI agents.",
    visual: <VisualExplore />
  },
  {
    id: "create",
    title: "Create the agent",
    desc: "Ground agents in your brand standards, compliance rules, and workflows so every interaction is consistent and on-policy.",
    visual: <VisualCreate />
  },
  {
    id: "policies",
    title: "Define policies",
    desc: "Set clear guardrails in plain language. Decide what should be automated, when to escalate, and how to manage sensitive cases.",
    visual: <VisualPolicies />
  },
  {
    id: "logic",
    title: "Design the logic",
    desc: "Map conversation flows and escalation paths. Extend capabilities through APIs and custom code to connect seamlessly with your systems.",
    visual: <VisualLogic />
  },
  {
    id: "test",
    title: "Test and launch",
    desc: "Validate performance with AI-driven simulations built from real customer conversations. Run regression tests, A/B experiments, and deploy safely with instant rollback.",
    visual: <VisualTest />
  },
  {
    id: "monitor",
    title: "Monitor and improve",
    desc: "Replay conversations, review transcripts, and convert real cases into test suites. Use experiments to confirm improvements before release.",
    visual: <VisualMonitor />
  }
];

function VisualExplore() {
  return (
    <div className="w-full h-full bg-[#111] rounded-2xl flex items-center justify-center border border-white/10 overflow-hidden relative">
      <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80" alt="Landscape" className="absolute inset-0 w-full h-full object-cover opacity-50" />
      <div className="relative z-10 text-white text-2xl font-medium">Explore Agent Canvas</div>
    </div>
  );
}

function VisualCreate() {
  return (
    <div className="w-full h-full bg-[#111] rounded-2xl flex items-center justify-center border border-white/10 overflow-hidden relative">
      <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80" alt="Landscape" className="absolute inset-0 w-full h-full object-cover opacity-50" />
      <div className="relative z-10 bg-[#1a1a1a] border border-white/10 rounded-xl p-6 w-[400px] shadow-2xl">
        <h3 className="text-white text-lg font-medium mb-4 text-center">Create new agent</h3>
        <div className="flex gap-2 mb-6 bg-black/50 p-1 rounded-lg">
          <button className="flex-1 bg-[#2a2a2a] text-white py-2 rounded-md text-sm">Chat</button>
          <button className="flex-1 text-white/60 py-2 rounded-md text-sm">Voice</button>
          <button className="flex-1 text-white/60 py-2 rounded-md text-sm">Multi-modal</button>
        </div>
        <div className="mb-6">
          <p className="text-white/80 text-sm mb-2">Add training documents</p>
          <p className="text-white/50 text-xs mb-4">Attach files to give your agent business context</p>
          <div className="border border-dashed border-white/20 rounded-lg p-8 flex flex-col items-center justify-center text-white/40">
            <div className="flex gap-4 mb-2">
              <span className="w-4 h-4 bg-white/20 rounded-sm"></span>
              <span className="w-4 h-4 bg-white/20 rounded-sm"></span>
              <span className="w-4 h-4 bg-white/20 rounded-sm"></span>
            </div>
            <span className="text-xs">Drag files here or click to browse</span>
          </div>
        </div>
        <div className="flex justify-end gap-3">
          <button className="text-white/60 text-sm px-4 py-2 hover:text-white">Cancel</button>
          <button className="bg-white text-black text-sm px-4 py-2 rounded-full font-medium">Create agent</button>
        </div>
      </div>
    </div>
  );
}

function VisualPolicies() {
  return (
    <div className="w-full h-full bg-[#111] rounded-2xl flex border border-white/10 overflow-hidden">
      <div className="w-1/2 border-r border-white/10 p-4 flex flex-col">
        <div className="flex items-center gap-2 mb-6 bg-white/5 p-2 rounded-lg">
          <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-pink-500 to-orange-400"></div>
          <span className="text-white font-medium text-sm">Banking AI support agent</span>
        </div>
        <div className="space-y-1">
          <div className="text-white/80 text-sm py-2 px-3 bg-white/10 rounded-md flex items-center gap-2">
            <span className="w-4 h-4 border border-white/40 rounded-sm"></span> Policies
          </div>
          <div className="text-white/50 text-sm py-2 px-3 flex items-center gap-2">
            <span className="w-4 h-4 border border-white/20 rounded-sm"></span> Data sources
          </div>
          <div className="text-white/50 text-sm py-2 px-3 flex items-center gap-2">
            <span className="w-4 h-4 border border-white/20 rounded-sm"></span> Personalization
          </div>
          <div className="text-white/50 text-sm py-2 px-3 flex items-center gap-2">
            <span className="w-4 h-4 border border-white/20 rounded-sm"></span> Evaluation
          </div>
          <div className="text-white/50 text-sm py-2 px-3 flex items-center gap-2">
            <span className="w-4 h-4 border border-white/20 rounded-sm"></span> Advanced
          </div>
        </div>
        <div className="mt-auto space-y-2">
          <div className="flex justify-between items-center text-xs text-white/50 px-3 py-2 bg-white/5 rounded-md">
            <div className="flex items-center gap-2"><span className="w-3 h-3 border border-white/40 rounded-sm"></span> Remaining memory</div>
            <span className="text-white/80 bg-white/10 px-2 py-0.5 rounded">High</span>
          </div>
          <div className="flex justify-between items-center text-xs text-white/50 px-3 py-2 bg-white/5 rounded-md">
            <div className="flex items-center gap-2"><span className="w-3 h-3 border border-white/40 rounded-sm"></span> Last backed by</div>
            <span className="text-white/80">Internal system</span>
          </div>
        </div>
      </div>
      <div className="w-1/2 p-4 bg-[#161616]">
        <div className="mb-6">
          <h4 className="text-white/80 text-xs font-medium mb-3 uppercase tracking-wider">Scenarios</h4>
          <div className="space-y-2">
            <div className="bg-white/10 text-white text-sm p-2 rounded-md border border-white/20 flex items-center gap-2">
              <span className="w-3 h-3 bg-blue-500 rounded-full"></span> New account onboarding
            </div>
            <div className="text-white/50 text-sm p-2 flex items-center gap-2">
              <span className="w-3 h-3 border border-white/20 rounded-full"></span> Issue application support
            </div>
            <div className="text-white/50 text-sm p-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                 <span className="w-3 h-3 border border-white/20 rounded-full"></span> Fraud alert handling
              </div>
              <span className="text-[10px] bg-blue-500/20 text-blue-400 px-1.5 py-0.5 rounded">New</span>
            </div>
            <div className="text-white/50 text-sm p-2 flex items-center gap-2">
              <span className="w-3 h-3 border border-white/20 rounded-full"></span> Credit card replacement
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-white/80 text-xs font-medium mb-3 uppercase tracking-wider">Supporting docs</h4>
          <div className="space-y-2">
            <div className="text-white/60 text-sm flex items-center gap-2"><span className="w-3 h-4 border border-white/40 rounded-sm"></span> Compliance guidelines.pdf</div>
            <div className="text-white/60 text-sm flex items-center gap-2"><span className="w-3 h-4 border border-white/40 rounded-sm"></span> ID verification.csv</div>
            <div className="text-white/60 text-sm flex items-center gap-2"><span className="w-3 h-4 border border-white/40 rounded-sm"></span> Escalation flowchart.png</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function VisualLogic() {
  return (
    <div className="w-full h-full bg-[#111] rounded-2xl border border-white/10 overflow-hidden flex flex-col">
      <div className="p-4 border-b border-white/10 flex items-center justify-between bg-[#161616]">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-pink-500 to-orange-400"></div>
          <span className="text-white font-medium text-sm">Banking AI support agent</span>
          <span className="text-white/40 text-xs ml-2 flex items-center gap-1"><span className="w-3 h-3 border border-white/20 rounded-sm"></span> Multi-modal</span>
        </div>
        <div className="flex gap-2">
          <button className="text-white/60 text-xs px-3 py-1.5 border border-white/10 rounded-md flex items-center gap-1"><span className="w-3 h-3 border border-white/40 rounded-sm"></span> Draft</button>
          <button className="bg-white text-black text-xs px-3 py-1.5 rounded-md font-medium flex items-center gap-1"><span className="w-3 h-3 bg-black rounded-sm"></span> Deploy agent <span className="ml-1">▼</span></button>
        </div>
      </div>
      <div className="p-6 flex-1 overflow-y-auto">
        <h3 className="text-white text-lg font-medium mb-6">Scenario: New account onboarding</h3>
        
        <div className="space-y-6">
          <div className="border-l-2 border-blue-500 pl-4 relative">
            <div className="absolute w-3 h-3 bg-blue-500 rounded-full -left-[7px] top-1"></div>
            <h4 className="text-white text-sm font-medium mb-2 flex items-center justify-between">
              Scenario 1: Generic "Account Creation" inquiry
              <div className="flex items-center gap-2">
                <span className="text-white/60 text-xs">Marek Darek</span>
                <span className="bg-blue-500/20 text-blue-400 text-[10px] px-2 py-0.5 rounded">Calling</span>
              </div>
            </h4>
            <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-sm space-y-2">
              <div className="flex gap-2"><span className="text-white/40">Say</span> <span className="text-white/80">"Welcome to Acme Bank! We're excited to get you started with your new account. May I have your full name and date of birth to begin?"</span></div>
              <div className="flex gap-2"><span className="text-white/40">If</span> <span className="text-white/80">Customer provides info</span> <span className="text-blue-400 bg-blue-500/10 px-1 rounded">@info_confirmed</span> <span className="text-white/40">proceed to</span> <span className="text-white/80 flex items-center gap-1"><span className="w-3 h-3 border border-white/40 rounded-full"></span> Identity Verification</span></div>
              <div className="flex gap-2"><span className="text-white/40">If</span> <span className="text-white/80">Customer refuses</span> <span className="text-blue-400 bg-blue-500/10 px-1 rounded">@info_not_provided</span> <span className="text-white/40">proceed to</span> <span className="text-red-400 flex items-center gap-1"><span className="w-3 h-3 border border-red-400 rounded-full"></span> Escalation</span></div>
            </div>
          </div>

          <div className="border-l-2 border-white/20 pl-4 relative opacity-50">
            <div className="absolute w-3 h-3 bg-[#111] border-2 border-white/20 rounded-full -left-[7px] top-1"></div>
            <h4 className="text-white/80 text-sm font-medium mb-2">Scenario 2: Identity Verification</h4>
            <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-sm space-y-2">
              <div className="flex gap-2"><span className="text-white/40">Say</span> <span className="text-white/80">"Thank you. Please upload a photo of your government-issued ID, such as a passport or driver's license."</span></div>
              <div className="flex gap-2"><span className="text-white/40">If</span> <span className="text-white/80">Upload is successful</span> <span className="text-green-400 bg-green-500/10 px-1 rounded">@id_successfully_parsed</span> <span className="text-white/40">proceed to</span> <span className="text-white/80 flex items-center gap-1"><span className="w-3 h-3 border border-white/40 rounded-full"></span> Compliance Checks</span></div>
              <div className="flex gap-2"><span className="text-white/40">If</span> <span className="text-white/80">Upload fails up to 2 times</span> <span className="text-blue-400 bg-blue-500/10 px-1 rounded">@retry_limit_exceeded</span> <span className="text-white/40">if still fails, proceed to</span> <span className="text-red-400 flex items-center gap-1"><span className="w-3 h-3 border border-red-400 rounded-full"></span> Escalation</span></div>
            </div>
          </div>
          
          <div className="border-l-2 border-white/20 pl-4 relative opacity-50">
            <div className="absolute w-3 h-3 bg-[#111] border-2 border-white/20 rounded-full -left-[7px] top-1"></div>
            <h4 className="text-white/80 text-sm font-medium mb-2">Scenario 3: Compliance Checks</h4>
            <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-sm space-y-2">
              <div className="flex gap-2"><span className="text-white/40">Say</span> <span className="text-white/80">"We'll now verify your details against our compliance systems. This will only take a moment."</span></div>
              <div className="flex gap-2"><span className="text-white/40">If</span> <span className="text-white/80">Pass</span> <span className="text-green-400 bg-green-500/10 px-1 rounded">@KYC_passed</span> <span className="text-white/40">proceed to</span> <span className="text-white/80 flex items-center gap-1"><span className="w-3 h-3 border border-white/40 rounded-full"></span> Account Confirmation</span></div>
              <div className="flex gap-2"><span className="text-white/40">If</span> <span className="text-white/80">Fail (suspected ID mismatch)</span> <span className="text-red-400 bg-red-500/10 px-1 rounded">@KYC_failed_fraud</span> <span className="text-white/40">proceed to</span> <span className="text-red-400 flex items-center gap-1"><span className="w-3 h-3 border border-red-400 rounded-full"></span> Escalation</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function VisualTest() {
  return (
    <div className="w-full h-full bg-[#111] rounded-2xl flex items-center justify-center border border-white/10 overflow-hidden relative">
      <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80" alt="Landscape" className="absolute inset-0 w-full h-full object-cover opacity-50" />
      <div className="relative z-10 bg-[#1a1a1a]/90 backdrop-blur-md border border-white/10 rounded-xl p-6 w-[500px] shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-pink-500 to-orange-400"></div>
            <span className="text-white font-medium text-sm">Banking AI support agent</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-white/50 text-xs flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span> 1 hour ago
            </div>
            <div className="flex gap-1">
              <span className="w-1 h-1 bg-white/50 rounded-full"></span>
              <span className="w-1 h-1 bg-white/50 rounded-full"></span>
              <span className="w-1 h-1 bg-white/50 rounded-full"></span>
            </div>
          </div>
        </div>
        
        <h3 className="text-white text-lg font-medium mb-4">Test results</h3>
        
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
            <div className="text-white/60 text-xs mb-1">Pass rate</div>
            <div className="text-white text-3xl font-medium mb-1">99%</div>
            <div className="text-white/40 text-[10px]">Based on 1,250 simulations</div>
          </div>
          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
            <div className="text-white/60 text-xs mb-1">Simulations passed</div>
            <div className="text-white text-3xl font-medium mb-1">1,240</div>
            <div className="text-white/40 text-[10px]">All conditions met</div>
          </div>
          <div className="bg-white/5 rounded-lg p-4 border border-white/10">
            <div className="text-white/60 text-xs mb-1">Simulations failed</div>
            <div className="text-white text-3xl font-medium mb-1">10</div>
            <div className="text-white/40 text-[10px]">Failure conditions detected</div>
          </div>
        </div>

        <div className="bg-white/5 rounded-lg border border-white/10 overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 text-white/60 text-xs border-b border-white/10">
              <tr>
                <th className="p-3 font-medium">Test case</th>
                <th className="p-3 font-medium">Status</th>
                <th className="p-3 font-medium">Pass rate</th>
              </tr>
            </thead>
            <tbody className="text-white/80">
              <tr className="border-b border-white/5">
                <td className="p-3">Response Accuracy Test</td>
                <td className="p-3"><span className="text-green-400 flex items-center gap-1 bg-green-500/10 px-2 py-0.5 rounded w-fit"><span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span> Passed</span></td>
                <td className="p-3">100%</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="p-3">User Interaction Simulation</td>
                <td className="p-3"><span className="text-green-400 flex items-center gap-1 bg-green-500/10 px-2 py-0.5 rounded w-fit"><span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span> Passed</span></td>
                <td className="p-3">100%</td>
              </tr>
              <tr>
                <td className="p-3">AI Agent Error Handling Test Case</td>
                <td className="p-3"><span className="text-red-400 flex items-center gap-1 bg-red-500/10 px-2 py-0.5 rounded w-fit"><span className="w-1.5 h-1.5 bg-red-400 rounded-full"></span> Deviated</span></td>
                <td className="p-3">88%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function VisualMonitor() {
  return (
    <div className="w-full h-full bg-[#111] rounded-2xl flex items-center justify-center border border-white/10 overflow-hidden relative">
      <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80" alt="Landscape" className="absolute inset-0 w-full h-full object-cover opacity-50" />
      <div className="relative z-10 bg-[#1a1a1a]/90 backdrop-blur-md border border-white/10 rounded-xl p-6 w-[400px] shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white text-lg font-medium">Voice call details</h3>
          <div className="flex gap-2">
            <span className="bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded border border-green-500/30 flex items-center gap-1"><span className="w-2 h-2 bg-green-400 rounded-full"></span> Happy</span>
            <span className="bg-white/10 text-white/80 text-xs px-2 py-1 rounded border border-white/20 flex items-center gap-1"><span className="w-2 h-2 bg-white/60 rounded-full"></span> Transferred</span>
          </div>
        </div>
        
        <div className="text-white/60 text-xs mb-4 space-y-1">
          <div>Ticket ID: <span className="text-blue-400">#cal_v1747_3</span></div>
          <div>Aug 16, 2025 23:56 <span className="text-white/40">(2m 7s)</span></div>
        </div>

        <div className="bg-black/50 rounded-lg p-3 mb-4 flex items-center gap-3">
          <button className="w-8 h-8 bg-white text-black rounded-full flex items-center justify-center text-xs">▶</button>
          <div className="flex-1 h-1 bg-white/20 rounded-full relative">
            <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-white rounded-full"></div>
            <div className="absolute left-1/3 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full"></div>
          </div>
          <span className="text-white/60 text-xs">0:19</span>
          <span className="text-white/40 text-xs">-1 dB</span>
        </div>

        <div className="flex gap-4 border-b border-white/10 mb-4">
          <button className="text-white text-sm pb-2 border-b-2 border-white">Transcript</button>
          <button className="text-white/50 text-sm pb-2">Details</button>
          <button className="text-white/50 text-sm pb-2">Latency</button>
        </div>

        <div className="space-y-4">
          <div className="bg-green-500/10 border border-green-500/20 text-green-400 text-xs p-2 rounded flex items-center justify-between">
            <span className="flex items-center gap-1"><span className="w-3 h-3 border border-green-400 rounded-sm"></span> Initialization code</span>
            <span>4 logs</span>
          </div>
          <div className="flex gap-3">
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-pink-500 to-orange-400 shrink-0"></div>
            <div className="text-white/80 text-sm bg-white/5 p-3 rounded-lg rounded-tl-none">
              Hello! You're speaking with Giga, your AI support assistant. How can I assist you today?
            </div>
          </div>
          <div className="flex gap-3 flex-row-reverse">
            <div className="w-6 h-6 rounded-full bg-blue-500 shrink-0 flex items-center justify-center text-[10px] text-white">JD</div>
            <div className="text-black text-sm bg-white p-3 rounded-lg rounded-tr-none">
              Hi, I'd like to know more about what you can do.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export const AgentCanvas = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const DURATION = 5000; // 5 seconds per tab
  const UPDATE_INTERVAL = 50;

  const startProgress = () => {
    setProgress(0);
    if (intervalRef.current) clearInterval(intervalRef.current);
    
    intervalRef.current = setInterval(() => {
      setProgress((prev) => {
        const next = prev + (UPDATE_INTERVAL / DURATION) * 100;
        if (next >= 100) {
          setActiveTab((current) => (current + 1) % tabs.length);
          return 0;
        }
        return next;
      });
    }, UPDATE_INTERVAL);
  };

  useEffect(() => {
    startProgress();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [activeTab]);

  const handleTabClick = (index: number) => {
    setActiveTab(index);
    startProgress();
  };

  return (
    <section className="py-24 bg-[#0a0a0a] text-white relative z-20">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex flex-col lg:flex-row gap-12 h-auto lg:h-[600px]">
          {/* Left: Tabs */}
          <div className="w-full lg:w-[350px] flex flex-col gap-2 shrink-0">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-6 h-6 rounded bg-gradient-to-tr from-pink-500 to-orange-400 flex items-center justify-center">
                  <div className="w-3 h-3 border-2 border-white rounded-sm"></div>
                </div>
                <h2 className="text-2xl font-medium">Agent Canvas</h2>
              </div>
              <p className="text-white/60 text-sm max-w-xs">
                The fastest way to build, govern, and scale enterprise AI agents.
              </p>
            </div>

            {tabs.map((tab, index) => {
              const isActive = index === activeTab;
              return (
                <div key={tab.id} className="flex flex-col">
                  {/* Progress Bar Line */}
                  <div className="h-[2px] w-full bg-white/10 mb-2 overflow-hidden rounded-full">
                    {isActive && (
                      <motion.div 
                        className="h-full bg-white"
                        initial={{ width: "0%" }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: UPDATE_INTERVAL / 1000, ease: "linear" }}
                      />
                    )}
                    {index < activeTab && <div className="h-full w-full bg-white/30" />}
                  </div>
                  
                  <button 
                    onClick={() => handleTabClick(index)}
                    className={`text-left py-2 transition-colors ${isActive ? "text-white" : "text-white/50 hover:text-white/80"}`}
                  >
                    <h3 className="text-base font-medium">{tab.title}</h3>
                  </button>
                  
                  <AnimatePresence>
                    {isActive && index !== 0 && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="text-white/60 text-sm pb-4 pt-2 leading-relaxed">
                          {tab.desc}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right: Visual Area */}
          <div className="flex-1 relative rounded-2xl overflow-hidden bg-[#111] min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                {tabs[activeTab].visual}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
};
