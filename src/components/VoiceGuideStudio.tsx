import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, Mic, Play, Square } from 'lucide-react';
import { GLOBAL_LANGUAGES } from '../data/languages';
import type { VoiceGender } from '../types/voidmap';
import { answerVoidmapQuestion, selectPreferredVoice } from '../utils/voidmapLogic';

interface VoiceGuideStudioProps {
  languageCode: string;
  voiceGender: VoiceGender;
  stepIndex: number;
  onLanguageChange: (code: string) => void;
  onGenderChange: (gender: VoiceGender) => void;
  onStepChange: (index: number) => void;
  onGuidePlayed: (languageName: string, stepTitle: string, gender: VoiceGender) => void;
  onQuestionAnswered: (question: string, answer: string) => void;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((ev: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function VoiceGuideStudio({
  languageCode,
  voiceGender,
  stepIndex,
  onLanguageChange,
  onGenderChange,
  onStepChange,
  onGuidePlayed,
  onQuestionAnswered,
}: VoiceGuideStudioProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListeningMic, setIsListeningMic] = useState(false);
  const [activeVoiceNote, setActiveVoiceNote] = useState<string>('');
  const [askInput, setAskInput] = useState('');
  const [qaResponse, setQaResponse] = useState<{ question: string; answer: string } | null>(null);
  const [askError, setAskError] = useState<string>('');
  const fallbackTimerRef = useRef<ReturnType<typeof globalThis.setTimeout> | null>(null);

  const selectedLanguage =
    GLOBAL_LANGUAGES.find((lang) => lang.code === languageCode) ?? GLOBAL_LANGUAGES[0];
  const currentStep = selectedLanguage.steps[stepIndex] ?? selectedLanguage.steps[0];

  const clearFallbackTimer = () => {
    if (fallbackTimerRef.current !== null) {
      globalThis.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  };

  const stopSpeech = () => {
    clearFallbackTimer();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  useEffect(() => {
    return () => {
      clearFallbackTimer();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speakUtteranceText = (textToSpeak: string, targetLangCode: string, statusLabel: string) => {
    stopSpeech();
    setIsSpeaking(true);

    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setActiveVoiceNote(statusLabel);
      fallbackTimerRef.current = globalThis.setTimeout(() => {
        setIsSpeaking(false);
      }, 4200);
      return;
    }

    try {
      const synth = window.speechSynthesis;
      const voices = synth.getVoices();
      const matched = selectPreferredVoice(voices, targetLangCode, voiceGender);

      if (voices.length === 0) {
        setActiveVoiceNote(statusLabel);
        fallbackTimerRef.current = globalThis.setTimeout(() => {
          setIsSpeaking(false);
        }, 4200);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = targetLangCode;
      if (matched) {
        utterance.voice = matched;
        setActiveVoiceNote(`Speaking via ${matched.name}`);
      } else {
        setActiveVoiceNote(statusLabel);
      }
      utterance.pitch = voiceGender === 'female' ? 1.08 : 0.92;
      utterance.rate = 0.98;
      utterance.onend = () => {
        clearFallbackTimer();
        setIsSpeaking(false);
      };
      utterance.onerror = () => {
        clearFallbackTimer();
        setIsSpeaking(false);
      };

      synth.speak(utterance);
      fallbackTimerRef.current = globalThis.setTimeout(() => {
        setIsSpeaking(false);
      }, 15000);
    } catch {
      setIsSpeaking(false);
    }
  };

  const speakCurrentStep = () => {
    setQaResponse(null);
    onGuidePlayed(selectedLanguage.nativeName, currentStep.title, voiceGender);
    speakUtteranceText(
      currentStep.script,
      selectedLanguage.code,
      `Active visual narration · ${selectedLanguage.nativeName} (${voiceGender === 'female' ? 'Female' : 'Male'})`,
    );
  };

  const handleAskSubmit = (questionText?: string) => {
    const query = (questionText ?? askInput).trim();
    if (!query) {
      setAskError('Enter a question in any language before asking VOIDMAP.');
      return;
    }
    setAskError('');
    const { answer, detectedLangCode } = answerVoidmapQuestion(query, selectedLanguage.code);
    setQaResponse({ question: query, answer });
    onQuestionAnswered(query, answer);
    speakUtteranceText(
      answer,
      detectedLangCode,
      `Concierge response · ${detectedLangCode} (${voiceGender === 'female' ? 'Female' : 'Male'})`,
    );
  };

  const handleStartMic = () => {
    if (typeof window === 'undefined') return;
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const RecognitionCtor = win.SpeechRecognition ?? win.webkitSpeechRecognition;
    if (!RecognitionCtor) {
      setAskError('Microphone dictation is unavailable in this browser; type your question instead.');
      return;
    }
    setAskError('');
    try {
      const recognition = new RecognitionCtor();
      recognition.lang = selectedLanguage.code;
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      setIsListeningMic(true);
      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript ?? '';
        if (transcript) {
          setAskInput(transcript);
          handleAskSubmit(transcript);
        }
      };
      recognition.onerror = () => {
        setIsListeningMic(false);
        setAskError('Could not capture microphone audio. Please type your question.');
      };
      recognition.onend = () => {
        setIsListeningMic(false);
      };
      recognition.start();
    } catch {
      setIsListeningMic(false);
      setAskError('Microphone permission unavailable.');
    }
  };

  const handleSelectStep = (idx: number) => {
    stopSpeech();
    setQaResponse(null);
    onStepChange(idx);
  };

  const handleNextStep = () => {
    const nextIdx = (stepIndex + 1) % 4;
    stopSpeech();
    setQaResponse(null);
    onStepChange(nextIdx);
  };

  const handleLanguageSelect = (nextCode: string) => {
    stopSpeech();
    setQaResponse(null);
    onLanguageChange(nextCode);
  };

  const handleGenderSelect = (gender: VoiceGender) => {
    stopSpeech();
    onGenderChange(gender);
  };

  return (
    <section
      id="voice-section"
      aria-label="Human Voice Guide Studio"
      className="rounded-3xl bg-obsidian-900/85 border border-champagne-500/25 p-7 sm:p-10 lg:p-12 space-y-8"
    >
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-10">
        {/* Left: Speaker Persona & Live Dialogue */}
        <div className="space-y-5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wider uppercase text-champagne-300">
            <span>Zero-Lag Human Voice Concierge</span>
            <span aria-hidden="true" className="text-slate-500">·</span>
            <span className="font-mono tabular-nums text-slate-300">
              Step {currentStep.stepNumber} of 4
            </span>
            <span aria-hidden="true" className="text-slate-500">·</span>
            <span className="text-slate-400">{selectedLanguage.nativeName}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
            {qaResponse ? 'VOIDMAP Voice Concierge Answer' : currentStep.title}
          </h1>

          <div
            data-testid="guide-script-box"
            className="rounded-2xl bg-obsidian-950/90 border border-white/[0.07] p-5 sm:p-6 space-y-2"
          >
            {qaResponse ? (
              <>
                <p className="text-xs text-champagne-400 font-medium">
                  Question: &ldquo;{qaResponse.question}&rdquo;
                </p>
                <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                  {qaResponse.answer}
                </p>
              </>
            ) : (
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-light">
                &ldquo;{currentStep.script}&rdquo;
              </p>
            )}
          </div>

          {/* Step Selector Buttons */}
          <div
            className="pt-1 grid grid-cols-2 sm:grid-cols-4 gap-2"
            role="group"
            aria-label="Guide Steps"
          >
            {selectedLanguage.steps.map((step, idx) => {
              const active = idx === stepIndex && !qaResponse;
              return (
                <button
                  key={step.stepNumber}
                  type="button"
                  onClick={() => handleSelectStep(idx)}
                  aria-pressed={active}
                  className={`px-3 py-2.5 rounded-xl text-xs font-medium text-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-400 ${
                    active
                      ? 'bg-champagne-500 text-obsidian-950 font-semibold'
                      : 'bg-obsidian-800 text-slate-300 hover:text-white hover:bg-obsidian-850'
                  }`}
                >
                  {step.pillLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Language Selector, Gender Toggle & Playback Controls */}
        <div className="w-full xl:w-[440px] shrink-0 rounded-2xl bg-obsidian-950/90 border border-white/[0.07] p-6 sm:p-7 space-y-6">
          <div className="space-y-2">
            <label
              htmlFor="language-select"
              className="block text-xs uppercase tracking-widest text-slate-400 font-medium"
            >
              Country &amp; Native Language
            </label>
            <div className="relative">
              <select
                id="language-select"
                value={languageCode}
                onChange={(e) => handleLanguageSelect(e.target.value)}
                className="w-full appearance-none rounded-xl bg-obsidian-850 border border-white/10 px-4 py-3.5 pr-10 text-sm text-white focus:outline-none focus:border-champagne-400 transition-colors cursor-pointer"
              >
                {GLOBAL_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code} className="bg-obsidian-900 text-white">
                    {lang.displayLabel}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="w-4 h-4 text-champagne-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="space-y-2">
            <span className="block text-xs uppercase tracking-widest text-slate-400 font-medium">
              Human Speaker Voice
            </span>
            <div className="grid grid-cols-2 gap-3" role="group" aria-label="Voice Gender">
              <button
                type="button"
                onClick={() => handleGenderSelect('female')}
                aria-pressed={voiceGender === 'female'}
                className={`py-3 px-4 rounded-xl border text-sm font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-400 ${
                  voiceGender === 'female'
                    ? 'border-champagne-400 bg-champagne-500/15 text-champagne-300'
                    : 'border-white/10 bg-obsidian-850 text-slate-400 hover:text-white'
                }`}
              >
                Female Voice
              </button>
              <button
                type="button"
                onClick={() => handleGenderSelect('male')}
                aria-pressed={voiceGender === 'male'}
                className={`py-3 px-4 rounded-xl border text-sm font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-400 ${
                  voiceGender === 'male'
                    ? 'border-champagne-400 bg-champagne-500/15 text-champagne-300'
                    : 'border-white/10 bg-obsidian-850 text-slate-400 hover:text-white'
                }`}
              >
                Male Voice
              </button>
            </div>
          </div>

          {/* Soundwave Visualizer + Playback Buttons */}
          <div className="pt-1 space-y-2.5">
            <div className="flex items-center justify-between gap-3">
              <div
                id="voice-visualizer"
                data-speaking={isSpeaking ? 'true' : 'false'}
                className={`flex items-center gap-1.5 h-10 px-4 rounded-xl bg-obsidian-850 border border-white/[0.06] ${
                  isSpeaking ? 'speaking border-champagne-500/40' : ''
                }`}
                aria-label={isSpeaking ? 'Voice guide speaking' : 'Voice guide idle'}
              >
                <span className="voice-bar w-1 h-4 rounded-full bg-champagne-400" />
                <span className="voice-bar w-1 h-6 rounded-full bg-champagne-300" />
                <span className="voice-bar w-1 h-3 rounded-full bg-champagne-500" />
                <span className="voice-bar w-1 h-7 rounded-full bg-champagne-400" />
                <span className="voice-bar w-1 h-5 rounded-full bg-champagne-300" />
                <span className="voice-bar w-1 h-6 rounded-full bg-champagne-500" />
                <span className="voice-bar w-1 h-4 rounded-full bg-champagne-400" />
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={speakCurrentStep}
                  className="px-4 py-3 rounded-xl bg-champagne-500 hover:bg-champagne-400 text-obsidian-950 font-semibold text-sm flex items-center gap-2 whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-300"
                >
                  <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  <span>{isSpeaking ? 'Speaking...' : 'Listen Guide'}</span>
                </button>
                <button
                  type="button"
                  onClick={stopSpeech}
                  aria-label="Stop Voice Guide"
                  className="p-3 rounded-xl bg-obsidian-850 hover:bg-obsidian-800 border border-white/10 text-slate-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-400"
                >
                  <Square className="w-4 h-4 fill-current" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNextStep}
                  aria-label="Next Guide Step"
                  className="p-3 rounded-xl bg-obsidian-850 hover:bg-obsidian-800 border border-white/10 text-champagne-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-400"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {activeVoiceNote ? (
              <p className="text-xs text-slate-400 font-mono truncate">{activeVoiceNote}</p>
            ) : null}
          </div>
        </div>
      </div>

      {/* Instant Interactive Q&A Bar */}
      <div className="pt-6 border-t border-white/[0.07] space-y-2.5">
        <label htmlFor="ask-input" className="sr-only">
          Ask VOIDMAP anything in any language
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="ask-input"
            type="text"
            value={askInput}
            onChange={(e) => {
              setAskInput(e.target.value);
              if (askError) setAskError('');
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAskSubmit();
              }
            }}
            placeholder="Ask VOIDMAP anything in any language (e.g., How does VOIDMAP work? / یہ ویب سائٹ کیسے کام کرتی ہے؟)..."
            className="flex-1 rounded-xl bg-obsidian-950 border border-white/10 px-4 py-3.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-champagne-400 transition-colors"
          />

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleStartMic}
              className={`px-4 py-3.5 rounded-xl border text-sm font-medium flex items-center gap-2 whitespace-nowrap transition-colors ${
                isListeningMic
                  ? 'border-champagne-400 bg-champagne-500/15 text-champagne-300'
                  : 'border-white/10 bg-obsidian-850 hover:bg-obsidian-800 text-slate-200'
              }`}
            >
              <Mic className="w-4 h-4 text-champagne-400" aria-hidden="true" />
              <span>{isListeningMic ? 'Listening...' : 'Speak'}</span>
            </button>
            <button
              type="button"
              onClick={() => handleAskSubmit()}
              className="px-5 py-3.5 rounded-xl bg-champagne-500 hover:bg-champagne-400 text-obsidian-950 font-semibold text-sm whitespace-nowrap transition-colors"
            >
              Ask &amp; Listen
            </button>
          </div>
        </div>
        {askError ? (
          <p role="alert" className="text-xs text-rose-400">
            {askError}
          </p>
        ) : null}
      </div>
    </section>
  );
}
