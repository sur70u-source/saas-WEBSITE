import React, { useState } from 'react';
import { 
  Play, 
  CheckCircle2, 
  RotateCw, 
  Sparkles, 
  Plus, 
  Trash2, 
  Zap, 
  MessageSquare, 
  Database, 
  FileText, 
  Users, 
  GitBranch, 
  ArrowDown,
  Terminal,
  Activity
} from 'lucide-react';
import { WorkflowStep, WorkflowRunLog } from '../types';
import { DEFAULT_WORKFLOW_DEMO } from '../data/saasifyData';

export const WorkflowSimulator: React.FC = () => {
  const [steps, setSteps] = useState<WorkflowStep[]>(DEFAULT_WORKFLOW_DEMO);
  const [isRunning, setIsRunning] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState<number | null>(null);
  const [logs, setLogs] = useState<WorkflowRunLog[]>([
    {
      id: 'log-101',
      timestamp: '10:42:01 AM',
      workflowName: 'Customer Onboarding Flow',
      duration: '320ms',
      status: 'Success',
      itemsProcessed: 1
    },
    {
      id: 'log-100',
      timestamp: '10:15:30 AM',
      workflowName: 'Customer Onboarding Flow',
      duration: '410ms',
      status: 'Success',
      itemsProcessed: 1
    }
  ]);

  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users': return <Users className="w-5 h-5 text-blue-600" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-purple-600" />;
      case 'MessageSquare': return <MessageSquare className="w-5 h-5 text-emerald-600" />;
      case 'FileText': return <FileText className="w-5 h-5 text-amber-600" />;
      case 'Database': return <Database className="w-5 h-5 text-indigo-600" />;
      case 'GitBranch': return <GitBranch className="w-5 h-5 text-sky-600" />;
      default: return <Zap className="w-5 h-5 text-blue-600" />;
    }
  };

  const handleRunWorkflow = () => {
    if (isRunning) return;
    setIsRunning(true);
    setActiveStepIndex(0);

    // Reset step status
    setSteps(prev => prev.map(s => ({ ...s, status: 'idle' })));

    let currentIndex = 0;

    const interval = setInterval(() => {
      setSteps(prev => prev.map((step, idx) => {
        if (idx === currentIndex) return { ...step, status: 'running' };
        if (idx < currentIndex) return { ...step, status: 'success' };
        return step;
      }));

      setActiveStepIndex(currentIndex);

      if (currentIndex >= steps.length) {
        clearInterval(interval);
        setSteps(prev => prev.map(s => ({ ...s, status: 'success' })));
        setIsRunning(false);
        setActiveStepIndex(null);

        // Add new log
        const newLog: WorkflowRunLog = {
          id: `log-${Date.now()}`,
          timestamp: new Date().toLocaleTimeString(),
          workflowName: 'Live Test Automation',
          duration: `${Math.floor(Math.random() * 200 + 180)}ms`,
          status: 'Success',
          itemsProcessed: 1
        };
        setLogs(prev => [newLog, ...prev]);
      } else {
        currentIndex++;
      }
    }, 700);
  };

  const handleAddStep = () => {
    const newStep: WorkflowStep = {
      id: `step-${Date.now()}`,
      type: 'action',
      title: 'Post Webhook Payload',
      description: 'Sends JSON execution payload to custom external endpoint.',
      icon: 'Database',
      app: 'Custom Webhook',
      status: 'idle',
      config: { Method: 'POST', Format: 'JSON' }
    };
    setSteps(prev => [...prev, newStep]);
  };

  const handleDeleteStep = (id: string) => {
    if (steps.length <= 1) return;
    setSteps(prev => prev.filter(s => s.id !== id));
  };

  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden text-slate-100">
      
      {/* Top Bar / Controls */}
      <div className="bg-slate-950/80 px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-amber-500 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>
          </div>
          <span className="text-xs font-mono text-slate-400 border-l border-slate-800 pl-3">
            Workflow: <span className="text-white font-bold">Enterprise Onboarding Pipeline</span>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleAddStep}
            disabled={isRunning}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-700"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Node
          </button>

          <button
            onClick={handleRunWorkflow}
            disabled={isRunning}
            id="run-workflow-btn"
            className={`px-4 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 shadow-md transition-all ${
              isRunning
                ? 'bg-amber-600 text-white cursor-not-allowed animate-pulse'
                : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-900/40'
            }`}
          >
            {isRunning ? (
              <>
                <RotateCw className="w-3.5 h-3.5 animate-spin" />
                Executing Nodes...
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                Run Test Workflow
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Canvas Area */}
      <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 bg-slate-900">
        
        {/* Node Flow Canvas */}
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Interactive Step Hierarchy
            </span>
            <span className="text-[11px] text-slate-500">
              {steps.length} Steps configured
            </span>
          </div>

          {steps.map((step, index) => {
            const isLast = index === steps.length - 1;
            const isStepRunning = step.status === 'running';
            const isStepSuccess = step.status === 'success';

            return (
              <React.Fragment key={step.id}>
                <div 
                  className={`p-4 rounded-xl border transition-all duration-300 relative group ${
                    isStepRunning
                      ? 'bg-blue-950/60 border-blue-500 shadow-lg shadow-blue-500/10 ring-2 ring-blue-500/30'
                      : isStepSuccess
                      ? 'bg-emerald-950/20 border-emerald-800/80'
                      : 'bg-slate-800/60 border-slate-700/80 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                        step.type === 'ai_transform'
                          ? 'bg-purple-900/40 border-purple-500/40'
                          : 'bg-slate-800 border-slate-700'
                      }`}>
                        {getStepIcon(step.icon)}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-white">
                            {index + 1}. {step.title}
                          </span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800 text-slate-300 border border-slate-700">
                            {step.app}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                          {step.description}
                        </p>

                        {step.config && (
                          <div className="mt-2 flex flex-wrap gap-2">
                            {Object.entries(step.config).map(([key, val]) => (
                              <span key={key} className="text-[10px] font-mono bg-slate-950 px-2 py-0.5 rounded text-blue-300 border border-slate-800">
                                {key}: <span className="text-slate-300">{val}</span>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {isStepRunning && (
                        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 text-xs font-bold animate-pulse">
                          <RotateCw className="w-3 h-3 animate-spin" />
                          Running
                        </span>
                      )}

                      {isStepSuccess && (
                        <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Done
                        </span>
                      )}

                      {steps.length > 1 && !isRunning && (
                        <button
                          onClick={() => handleDeleteStep(step.id)}
                          className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-colors"
                          title="Delete Step"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {!isLast && (
                  <div className="flex justify-center py-0.5">
                    <ArrowDown className="w-4 h-4 text-slate-600 animate-bounce" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Execution Logs Sidebar */}
        <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
              <span className="text-xs font-bold text-slate-300 flex items-center gap-2">
                <Terminal className="w-4 h-4 text-blue-400" />
                Live Execution Logs
              </span>
              <span className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-mono">
                <Activity className="w-3 h-3" />
                Stream Active
              </span>
            </div>

            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {logs.map((log) => (
                <div key={log.id} className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono space-y-1">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="text-slate-300 font-semibold">{log.workflowName}</span>
                    <span className="text-emerald-400">{log.status}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>{log.timestamp}</span>
                    <span>Duration: {log.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 mt-4 text-center">
            <p className="text-[11px] text-slate-500">
              ⚡ Executed via SaaSify Low-Latency Runtime Engine
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
