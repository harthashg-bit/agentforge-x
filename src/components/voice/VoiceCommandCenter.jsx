import React, { useState, useEffect } from 'react';
import SectionHeader from '../common/SectionHeader';
import GlassCard from '../common/GlassCard';
import GlowButton from '../common/GlowButton';
import VoiceVisualizer from './VoiceVisualizer';
import { useDashboard } from '../../context/DashboardContext';
import { Mic, MicOff, Speech, Volume2, HelpCircle, Activity } from 'lucide-react';

export const VoiceCommandCenter = () => {
  const { voiceLogs, runVoiceCommand } = useDashboard();
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [recognition, setRecognition] = useState(null);
  const [voiceSupport, setVoiceSupport] = useState(true);

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'en-US';

      rec.onstart = () => {
        setListening(true);
        setTranscript('Listening for input...');
      };

      rec.onresult = async (event) => {
        const text = event.results[0][0].transcript;
        const conf = event.results[0][0].confidence;
        setTranscript(text);
        setListening(false);
        await runVoiceCommand(text, conf);
      };

      rec.onerror = (err) => {
        console.error('[VoiceCommandCenter] Speech recognition error:', err);
        setListening(false);
        setTranscript(`Error detected: ${err.error}. Check mic permissions.`);
      };

      rec.onend = () => {
        setListening(false);
      };

      setRecognition(rec);
    } else {
      setVoiceSupport(false);
    }
  }, [runVoiceCommand]);

  const toggleListening = () => {
    if (listening) {
      recognition?.stop();
    } else {
      try {
        setTranscript('Activating microphone matrix...');
        recognition?.start();
      } catch (err) {
        // Fallback simulation if SpeechRecognition gets stuck or is unsupported
        simulateVoiceInput();
      }
    }
  };

  // Simulated Voice triggers for demonstration in offline environments
  const simulateVoiceInput = async () => {
    setListening(true);
    setTranscript('Listening (Simulation Mode)...');
    
    // Simulating thinking delay
    await new Promise((resolve) => setTimeout(resolve, 2500));

    const simulatedSpokenTranscripts = [
      "start sales lead generation pipeline",
      "create coding agent named compiler-node",
      "complete task database indexes",
      "clear memory cache"
    ];

    const randomIndex = Math.floor(Math.random() * simulatedSpokenTranscripts.length);
    const spoken = simulatedSpokenTranscripts[randomIndex];
    const confidence = 0.94 + Math.random() * 0.05;

    setTranscript(spoken);
    setListening(false);
    await runVoiceCommand(spoken, confidence);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Voice Command Center"
        subtitle="Hands-free cognitive command transceiver using browser speech pipelines"
        telemetry={`VOICE API STATUS: ${voiceSupport ? 'ONLINE' : 'SIMULATION MODE'}`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Transceiver microphone widget */}
        <div className="lg:col-span-1 space-y-4">
          <GlassCard glowColor="cyan" className="flex flex-col items-center justify-between text-center h-full">
            <div className="border-b border-cyber-light/45 pb-2.5 mb-4 w-full">
              <h4 className="text-xs font-bold font-mono text-white uppercase tracking-wider">
                Vocal Interface Transceiver
              </h4>
            </div>

            {/* Visualizer wave animation */}
            <div className="my-4">
              <VoiceVisualizer listening={listening} />
            </div>

            {/* Transcript display box */}
            <div className="w-full bg-cyber-black/75 border border-cyber-light/45 rounded-lg p-3 min-h-[70px] text-left font-mono text-xs mb-4">
              <span className="telemetry-txt block text-[7px] text-slate-500 mb-1.5">Mic Decrypted Text</span>
              <p className={`text-slate-200 ${listening ? 'text-brand-cyan animate-pulse' : ''}`}>
                {transcript || 'Press transceiver and speak commands...'}
              </p>
            </div>

            <GlowButton
              variant={listening ? 'green' : 'cyan'}
              onClick={toggleListening}
              icon={listening ? MicOff : Mic}
              className="w-full"
            >
              {listening ? 'Terminate Mic Stream' : 'Open Vocal Transceiver'}
            </GlowButton>
          </GlassCard>
        </div>

        {/* Center/Right Column: Logs and Grammar rules */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Vocal Grammar Rules Help */}
          <GlassCard glowColor="purple" className="flex flex-col justify-between">
            <div className="border-b border-cyber-light/45 pb-2 mb-3">
              <h4 className="text-xs font-bold font-mono text-white uppercase tracking-wider flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-brand-purple" />
                Vocal Grammar Dictionary
              </h4>
            </div>

            <div className="space-y-3.5 font-mono text-xs text-slate-400">
              <div className="p-2.5 rounded bg-cyber-black border border-cyber-light/40">
                <span className="text-brand-cyan font-bold block mb-1">Create Agent Route</span>
                <span className="text-slate-300">"Create agent [name] [Coding/Research/Sales/Support/Marketing]"</span>
              </div>
              <div className="p-2.5 rounded bg-cyber-black border border-cyber-light/40">
                <span className="text-brand-cyan font-bold block mb-1">Run Workflow Route</span>
                <span className="text-slate-300">"Start workflow [sales/code/sentiment/weekly]"</span>
              </div>
              <div className="p-2.5 rounded bg-cyber-black border border-cyber-light/40">
                <span className="text-brand-cyan font-bold block mb-1">Complete Task Route</span>
                <span className="text-slate-300">"Complete task [title keyword]"</span>
              </div>
              <div className="p-2.5 rounded bg-cyber-black border border-cyber-light/40">
                <span className="text-brand-cyan font-bold block mb-1">Optimizations</span>
                <span className="text-slate-300">"Clear memory cache"</span>
              </div>
            </div>
            
            <div className="mt-4 pt-3 border-t border-cyber-light/20 text-center">
              <span className="text-[9px] text-slate-500 font-mono">
                Supports natural language mapping overrides.
              </span>
            </div>
          </GlassCard>

          {/* Voice Execution Logs */}
          <GlassCard glowColor="cyan" className="flex flex-col h-full justify-between">
            <div className="border-b border-cyber-light/45 pb-2.5 mb-3 flex justify-between items-center">
              <h4 className="text-xs font-bold font-mono text-white uppercase tracking-wider flex items-center gap-1.5">
                <Volume2 className="w-4 h-4 text-brand-cyan" />
                Audible Transaction Log
              </h4>
              <span className="telemetry-txt text-[9px] text-slate-500">{voiceLogs.length} events</span>
            </div>

            <div className="flex-1 overflow-y-auto max-h-[300px] pr-1 space-y-2.5">
              {voiceLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-2.5 rounded bg-cyber-black border border-cyber-light/35 flex flex-col gap-1.5 font-mono text-[11px]"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-slate-450 truncate">"{log.transcript}"</span>
                    <span className={`px-1.5 py-0.5 rounded text-[8px] border uppercase ${
                      log.status === 'success' ? 'text-brand-green border-brand-green/30 bg-brand-green/5' :
                      log.status === 'failed' ? 'text-rose-500 border-rose-500/30 bg-rose-500/5' :
                      'text-slate-500 border-cyber-light/60 bg-cyber-light/10'
                    }`}>
                      {log.status}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-[9px] text-slate-500 border-t border-cyber-light/15 pt-1.5">
                    <span>Parsed: <code className="text-brand-purple">{log.command}</code></span>
                    <span>Confidence: {(log.confidence * 100).toFixed(0)}%</span>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default VoiceCommandCenter;
