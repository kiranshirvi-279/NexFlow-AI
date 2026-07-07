import React, { useState } from 'react';
import Toast from '../components/Toast';
import { 
  FiBriefcase, 
  FiUser, 
  FiCheck, 
  FiBell, 
  FiShield, 
  FiCpu, 
  FiRefreshCw, 
  FiSave,
  FiMoon
} from 'react-icons/fi';

const Settings = () => {
  // 1. Inputs Form States
  const [companyName, setCompanyName] = useState('NexFlow AI Lab');
  const [techStack, setTechStack] = useState('React, TailwindCSS, Vite, Framer Motion');
  
  const [fullName, setFullName] = useState('Vivaswath Supervisor');
  const [email, setEmail] = useState('supervisor@nexflow.ai');
  const [userRole, setUserRole] = useState('Principal Grid Administrator');

  const [activeTheme, setActiveTheme] = useState('cyber-dark'); // cyber-dark, slate-space, neon-purple
  
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [webhookNotifs, setWebhookNotifs] = useState(true);
  const [slackSync, setSlackSync] = useState(false);

  const [mfaEnabled, setMfaEnabled] = useState(true);
  const [sessionTimeout, setSessionTimeout] = useState('60'); // in minutes

  const [gatewayUrl, setGatewayUrl] = useState('https://api.replica-1.nexflow.ai/v1');
  const [bearerToken, setBearerToken] = useState('bearer_nsf_live_49f8a29b0a1d3c8c');

  // 2. Interactive Status States
  const [connChecking, setConnChecking] = useState(false);
  const [connStatus, setConnStatus] = useState(null); // 'success' | 'failed' | null
  const [toasts, setToasts] = useState([]);

  // Toast Trigger
  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  // Test Gateway Connection Simulation
  const handleTestConnection = () => {
    setConnChecking(true);
    setConnStatus(null);

    setTimeout(() => {
      setConnChecking(false);
      const isOk = Math.random() > 0.1; // 90% chance success
      if (isOk) {
        setConnStatus('success');
        addToast('Gateway Replica connection verified.', 'success');
      } else {
        setConnStatus('failed');
        addToast('Connection timeout. Check Bearer Token authorization.', 'error');
      }
    }, 1500);
  };

  const handleThemeChange = (themeName) => {
    setActiveTheme(themeName);
    if (themeName === 'cyber-dark') {
      document.body.style.backgroundColor = '#030408';
    } else if (themeName === 'slate-space') {
      document.body.style.backgroundColor = '#0b0c16';
    } else if (themeName === 'neon-purple') {
      document.body.style.backgroundColor = '#0b0414';
    }
    addToast(`Theme adjusted to ${themeName.replace('-', ' ')}.`, 'info');
  };

  // Save Settings State
  const handleSaveSettings = () => {
    addToast('Configuration parameters written to disk.', 'success');
  };

  return (
    <div className="space-y-8 pb-16 relative">
      {/* Settings Header Banner */}
      <div className="glass p-6 rounded-2xl flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-white mb-1">System Configuration</h3>
          <p className="text-xs text-slate-400">Configure replica clusters, notification webhooks, and supervisor authorization profiles</p>
        </div>
        <button
          onClick={handleSaveSettings}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyber-purple to-cyber-blue px-5 py-3 text-xs font-bold text-white shadow-lg shadow-cyber-purple/20 hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
        >
          <FiSave className="h-4 w-4" />
          Save Configurations
        </button>
      </div>

      {/* Grid containing Cards Settings Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Card 1: Company Profile */}
        <div className="glass p-6 rounded-2xl border border-white/5 space-y-4">
          <h4 className="text-sm font-bold text-white border-b border-white/5 pb-2 flex items-center gap-2">
            <FiBriefcase className="h-4.5 w-4.5 text-slate-500" />
            Company Profile
          </h4>
          
          <div className="space-y-4 text-xs font-semibold">
            <div className="space-y-1.5">
              <label className="text-slate-500 uppercase tracking-wide text-[10px]">Company Name</label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full rounded-xl border border-white/5 bg-white/5 px-4 py-2.5 text-slate-200 outline-none hover:border-white/10 focus:border-cyber-purple focus:bg-white/[0.07] focus:ring-1 focus:ring-cyber-purple transition-all"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-slate-500 uppercase tracking-wide text-[10px]">Orchestrator Stack</label>
              <input
                type="text"
                value={techStack}
                onChange={(e) => setTechStack(e.target.value)}
                className="w-full rounded-xl border border-white/5 bg-white/5 px-4 py-2.5 text-slate-200 outline-none hover:border-white/10 focus:border-cyber-purple focus:bg-white/[0.07] focus:ring-1 focus:ring-cyber-purple transition-all"
              />
            </div>
          </div>
        </div>

        {/* Card 2: User Profile */}
        <div className="glass p-6 rounded-2xl border border-white/5 space-y-4">
          <h4 className="text-sm font-bold text-white border-b border-white/5 pb-2 flex items-center gap-2">
            <FiUser className="h-4.5 w-4.5 text-slate-500" />
            User Profile
          </h4>

          <div className="space-y-4 text-xs font-semibold">
            <div className="space-y-1.5">
              <label className="text-slate-500 uppercase tracking-wide text-[10px]">Supervisor Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-xl border border-white/5 bg-white/5 px-4 py-2.5 text-slate-200 outline-none hover:border-white/10 focus:border-cyber-purple focus:bg-white/[0.07] focus:ring-1 focus:ring-cyber-purple transition-all"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-slate-500 uppercase tracking-wide text-[10px]">Work Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-white/5 bg-white/5 px-4 py-2.5 text-slate-200 outline-none hover:border-white/10 focus:border-cyber-purple focus:bg-white/[0.07] focus:ring-1 focus:ring-cyber-purple transition-all"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-slate-500 uppercase tracking-wide text-[10px]">Admin Designation</label>
                <input
                  type="text"
                  value={userRole}
                  onChange={(e) => setUserRole(e.target.value)}
                  className="w-full rounded-xl border border-white/5 bg-white/5 px-4 py-2.5 text-slate-200 outline-none hover:border-white/10 focus:border-cyber-purple focus:bg-white/[0.07] focus:ring-1 focus:ring-cyber-purple transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Theme Configuration */}
        <div className="glass p-6 rounded-2xl border border-white/5 space-y-4">
          <h4 className="text-sm font-bold text-white border-b border-white/5 pb-2 flex items-center gap-2">
            <FiMoon className="h-4.5 w-4.5 text-slate-500" />
            Grid Design Theme
          </h4>

          <div className="grid grid-cols-3 gap-3 text-xs">
            {/* Cyber Dark Theme */}
            <button
              onClick={() => handleThemeChange('cyber-dark')}
              className={`rounded-xl border p-4 text-center cursor-pointer flex flex-col items-center gap-2.5 transition-all ${
                activeTheme === 'cyber-dark' 
                  ? 'border-cyber-purple bg-cyber-purple/10 text-white font-extrabold shadow shadow-cyber-purple/10' 
                  : 'border-white/5 bg-white/5 text-slate-400 hover:bg-white/10'
              }`}
            >
              <div className="h-8 w-8 rounded bg-[#06070a] border border-white/10 flex items-center justify-center text-[10px] font-mono">Aa</div>
              <span>Cyber Dark</span>
            </button>

            {/* Slate Space Theme */}
            <button
              onClick={() => handleThemeChange('slate-space')}
              className={`rounded-xl border p-4 text-center cursor-pointer flex flex-col items-center gap-2.5 transition-all ${
                activeTheme === 'slate-space' 
                  ? 'border-cyber-purple bg-cyber-purple/10 text-white font-extrabold shadow shadow-cyber-purple/10' 
                  : 'border-white/5 bg-white/5 text-slate-400 hover:bg-white/10'
              }`}
            >
              <div className="h-8 w-8 rounded bg-[#090b11] border border-white/10 flex items-center justify-center text-[10px] font-mono">Aa</div>
              <span>Slate Space</span>
            </button>

            {/* Neon Purple Theme */}
            <button
              onClick={() => handleThemeChange('neon-purple')}
              className={`rounded-xl border p-4 text-center cursor-pointer flex flex-col items-center gap-2.5 transition-all ${
                activeTheme === 'neon-purple' 
                  ? 'border-cyber-purple bg-cyber-purple/10 text-white font-extrabold shadow shadow-cyber-purple/10' 
                  : 'border-white/5 bg-white/5 text-slate-400 hover:bg-white/10'
              }`}
            >
              <div className="h-8 w-8 rounded bg-[#080312] border border-white/10 flex items-center justify-center text-[10px] font-mono">Aa</div>
              <span>Neon Purple</span>
            </button>
          </div>
        </div>

        {/* Card 4: Notifications Configuration */}
        <div className="glass p-6 rounded-2xl border border-white/5 space-y-4">
          <h4 className="text-sm font-bold text-white border-b border-white/5 pb-2 flex items-center gap-2">
            <FiBell className="h-4.5 w-4.5 text-slate-500" />
            Alert Communications
          </h4>

          <div className="space-y-3.5 text-xs font-semibold">
            {/* E-mail digests */}
            <label className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={emailNotifs}
                onChange={() => setEmailNotifs(!emailNotifs)}
                className="h-4.5 w-4.5 rounded border-white/10 bg-white/5 text-cyber-purple focus:ring-cyber-purple cursor-pointer"
              />
              <div className="space-y-0.5">
                <p className="text-slate-300 group-hover:text-white transition-colors">Daily Email Digests</p>
                <p className="text-[10px] text-slate-500 font-medium">Send summary reports of autonomous transaction executions.</p>
              </div>
            </label>

            {/* High priority webhooks */}
            <label className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={webhookNotifs}
                onChange={() => setWebhookNotifs(!webhookNotifs)}
                className="h-4.5 w-4.5 rounded border-white/10 bg-white/5 text-cyber-purple focus:ring-cyber-purple cursor-pointer"
              />
              <div className="space-y-0.5">
                <p className="text-slate-300 group-hover:text-white transition-colors">Critical Failures Webhook</p>
                <p className="text-[10px] text-slate-500 font-medium">Post connection notifications immediately to backup replica endpoints.</p>
              </div>
            </label>

            {/* Slack integration sync */}
            <label className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={slackSync}
                onChange={() => setSlackSync(!slackSync)}
                className="h-4.5 w-4.5 rounded border-white/10 bg-white/5 text-cyber-purple focus:ring-cyber-purple cursor-pointer"
              />
              <div className="space-y-0.5">
                <p className="text-slate-300 group-hover:text-white transition-colors">Slack Integration Channel</p>
                <p className="text-[10px] text-slate-500 font-medium">Sync pending human review cards directly in designated #approvals channels.</p>
              </div>
            </label>
          </div>
        </div>

        {/* Card 5: Security Settings */}
        <div className="glass p-6 rounded-2xl border border-white/5 space-y-4">
          <h4 className="text-sm font-bold text-white border-b border-white/5 pb-2 flex items-center gap-2">
            <FiShield className="h-4.5 w-4.5 text-slate-500" />
            Security & Session Rules
          </h4>

          <div className="space-y-4 text-xs font-semibold">
            {/* MFA Switch */}
            <div className="flex items-center justify-between gap-4">
              <div className="space-y-0.5">
                <p className="text-slate-300">Multi-Factor Authentication (MFA)</p>
                <p className="text-[10px] text-slate-500 font-medium">Require physical hardware security key confirmation for approvals.</p>
              </div>
              <button
                onClick={() => setMfaEnabled(!mfaEnabled)}
                className={`relative inline-flex h-6 w-11 shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out cursor-pointer ${
                  mfaEnabled ? 'bg-cyber-purple' : 'bg-white/15'
                }`}
              >
                <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  mfaEnabled ? 'translate-x-5' : 'translate-x-0'
                }`} />
              </button>
            </div>

            {/* Session Timeout */}
            <div className="space-y-1.5">
              <label className="text-slate-500 uppercase tracking-wide text-[10px]">Session Timeout Limit (Minutes)</label>
              <input
                type="number"
                value={sessionTimeout}
                onChange={(e) => setSessionTimeout(e.target.value)}
                className="w-full rounded-xl border border-white/5 bg-white/5 px-4 py-2.5 text-slate-200 outline-none hover:border-white/10 focus:border-cyber-purple focus:bg-white/[0.07] focus:ring-1 focus:ring-cyber-purple transition-all"
              />
            </div>
          </div>
        </div>

        {/* Card 6: API Configuration Placeholder */}
        <div className="glass p-6 rounded-2xl border border-white/5 space-y-4">
          <h4 className="text-sm font-bold text-white border-b border-white/5 pb-2 flex items-center gap-2">
            <FiCpu className="h-4.5 w-4.5 text-slate-500" />
            API & Endpoint Gateway
          </h4>

          <div className="space-y-4 text-xs font-semibold">
            <div className="space-y-1.5">
              <label className="text-slate-500 uppercase tracking-wide text-[10px]">Replica Endpoint URL</label>
              <input
                type="text"
                value={gatewayUrl}
                onChange={(e) => setGatewayUrl(e.target.value)}
                className="w-full rounded-xl border border-white/5 bg-white/5 px-4 py-2.5 text-slate-200 outline-none hover:border-white/10 focus:border-cyber-purple focus:bg-white/[0.07] focus:ring-1 focus:ring-cyber-purple transition-all"
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-slate-500 uppercase tracking-wide text-[10px]">Bearer Security Token</label>
              <input
                type="password"
                value={bearerToken}
                onChange={(e) => setBearerToken(e.target.value)}
                className="w-full rounded-xl border border-white/5 bg-white/5 px-4 py-2.5 text-slate-200 outline-none hover:border-white/10 focus:border-cyber-purple focus:bg-white/[0.07] focus:ring-1 focus:ring-cyber-purple transition-all"
              />
            </div>

            {/* Test Connection Row */}
            <div className="flex items-center justify-between gap-4 border-t border-white/5 pt-4">
              <div className="flex items-center gap-2">
                {connStatus === 'success' && (
                  <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/20 uppercase tracking-wide">
                    Replica Online
                  </span>
                )}
                {connStatus === 'failed' && (
                  <span className="inline-flex items-center gap-1 text-[10px] text-red-400 font-bold bg-red-500/10 px-2.5 py-0.5 rounded border border-red-500/20 uppercase tracking-wide">
                    Timeout Error
                  </span>
                )}
              </div>

              <button
                onClick={handleTestConnection}
                disabled={connChecking}
                className="flex items-center gap-1.5 rounded-xl border border-white/5 bg-white/5 px-4 py-2 text-xs font-bold text-slate-300 hover:bg-white/10 hover:text-white transition-all disabled:opacity-50 cursor-pointer"
              >
                {connChecking ? (
                  <>
                    <FiRefreshCw className="h-4.5 w-4.5 animate-spin" />
                    Connecting...
                  </>
                ) : (
                  <>
                    <FiRefreshCw className="h-4.5 w-4.5" />
                    Test Connection
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Floating Save settings banner */}
      <div className="glass p-5 rounded-2xl flex items-center justify-between border border-white/5 bg-white/[0.01]">
        <span className="text-xs text-slate-400 font-semibold">Changes are saved locally to system registry.</span>
        <button
          onClick={handleSaveSettings}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyber-purple to-cyber-blue px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-cyber-purple/20 hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
        >
          <FiSave className="h-4 w-4" />
          Save Configurations
        </button>
      </div>

      {/* Floating Toast Notification alerts */}
      <Toast 
        toasts={toasts} 
        onClose={(id) => setToasts(prev => prev.filter(t => t.id !== id))} 
      />
    </div>
  );
};

export default Settings;
