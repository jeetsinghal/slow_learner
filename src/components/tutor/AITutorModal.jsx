import React, { useState, useEffect, useRef } from 'react';
import { useLearning } from '../../context/LearningStateContext';
import { useLanguage } from '../../context/LanguageContext';
import { 
  Bot, 
  X, 
  Send, 
  Sparkles, 
  Lightbulb, 
  Volume2, 
  VolumeX, 
  Edit3, 
  MessageSquare, 
  Eraser, 
  RotateCcw,
  CheckCircle,
  HelpCircle
} from 'lucide-react';

export const AITutorModal = () => {
  const { isAITutorOpen, setIsAITutorOpen, aiTutorInitialPrompt } = useLearning();
  const { lang, t } = useLanguage();

  const [activeTab, setActiveTab] = useState('chat'); // 'chat' | 'scratchpad'
  const [inputMessage, setInputMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "ai",
      text: lang === 'hi' 
        ? "नमस्ते! मैं आपका सुकराती एआई साथी हूँ। मैं सीधा उत्तर देने के बजाय आपको सोचने और खुद समाधान तक पहुँचने में मदद करूँगा। आज हम किस विषय पर काम करें?"
        : "Hello! I'm your Socratic AI learning companion. Instead of giving away direct answers, I'll guide your thinking step-by-step. What concept or problem should we explore together?",
      hintLevel: 0,
      timestamp: "Just now"
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Drawing Canvas Refs & State
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [strokeColor, setStrokeColor] = useState('#818cf8'); // indigo

  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (aiTutorInitialPrompt && isAITutorOpen) {
      handleUserPrompt(aiTutorInitialPrompt);
    }
  }, [aiTutorInitialPrompt, isAITutorOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  if (!isAITutorOpen) return null;

  const handleSpeak = (text) => {
    if (!('speechSynthesis' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    const cleanText = text.replace(/[*_#`]/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 0.95;
    utterance.lang = lang === 'hi' ? 'hi-IN' : 'en-US';
    utterance.onend = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleUserPrompt = (promptText) => {
    if (!promptText.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: "user",
      text: promptText,
      timestamp: "Just now"
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage("");
    setIsTyping(true);

    setTimeout(() => {
      let aiResponseText = "";
      const lower = promptText.toLowerCase();

      if (lower.includes("fraction") || lower.includes("denominator") || lower.includes("1/3") || lower.includes("1/4")) {
        aiResponseText = lang === 'hi'
          ? "बहुत बढ़िया सवाल! 🌟 कल्पना कीजिए कि आपके पास दो पिज्जा हैं—एक को 4 बराबर स्लाइस में काटा गया है (1/4) और दूसरे को 3 बराबर स्लाइस में (1/3)। क्या ये दोनों स्लाइस समान आकार की हैं? यदि नहीं, तो जोड़ने से पहले हम उन्हें एक ही आकार के टुकड़ों में कैसे बाँट सकते हैं?"
          : "Great question! 🌟 Imagine you have two identical cakes—one sliced into 4 equal quarters (1/4) and the other sliced into 3 equal thirds (1/3). Are the slice sizes the same? Before we can count them together, what common number can both 4 and 3 divide into evenly?";
      } else if (lower.includes("decimal") || lower.includes("0.3") || lower.includes("0.2")) {
        aiResponseText = lang === 'hi'
          ? "दशमलव गुणन के लिए: जब हम 0.3 (3 दसवें) को 0.2 (2 दसवें) से गुणा करते हैं, तो 3 × 2 = 6 होता है। लेकिन दसवां हिस्सा × दसवां हिस्सा = सौवां हिस्सा (Hundredths) बन जाता है। तो 6 सौवें हिस्से को दशमलव में कैसे लिखेंगे?"
          : "Let's explore place values! When you multiply 0.3 (3 tenths) by 0.2 (2 tenths), 3 × 2 gives 6. But tenths multiplied by tenths becomes hundredths! How would you write 6 hundredths as a decimal?";
      } else {
        aiResponseText = lang === 'hi'
          ? "आइए इसे सरल हिस्सों में बाँटते हैं! पहला कदम: आपको क्या ज्ञात है और आप क्या खोजने का प्रयास कर रहे हैं? अपने शब्दों में बताइए।"
          : "Let's break this down into friendly steps! First step: What information are we given, and what is our target goal? Tell me in your own words.";
      }

      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "ai",
          text: aiResponseText,
          timestamp: "Just now"
        }
      ]);
      setIsTyping(false);
    }, 900);
  };

  const handleHintLadder = (level) => {
    setIsTyping(true);
    setTimeout(() => {
      let hintText = "";
      if (level === 1) {
        hintText = "💡 **Gentle Nudge:** Think of fractions as measuring cups. You can only combine ingredients if your measuring marks have the exact same subdivision (e.g. 12ths).";
      } else if (level === 2) {
        hintText = "🎯 **Conceptual Anchor:** Convert each fraction into equivalent twelfths: \n• 1/4 = (1 × 3) / (4 × 3) = **3/12** \n• 1/3 = (1 × 4) / (3 × 4) = **4/12**";
      } else {
        hintText = "🚀 **Worked Step:** Now that denominators match (both are 12), add numerators directly: **3/12 + 4/12 = 7/12**.";
      }

      setMessages(prev => [
        ...prev,
        {
          id: Date.now(),
          sender: "ai",
          text: hintText,
          timestamp: "Just now"
        }
      ]);
      setIsTyping(false);
    }, 600);
  };

  // Scratchpad drawing handlers
  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700/80 rounded-3xl w-full max-w-2xl h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 bg-slate-900/90 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-indigo-600/30 border border-indigo-500/50 flex items-center justify-center text-indigo-400">
              <Bot className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-white text-sm sm:text-base">{t.aiTutor.title}</h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800 font-semibold">
                  Socratic Mode
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">{t.aiTutor.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Tab switch between Chat and Scratchpad */}
            <div className="flex bg-slate-800 p-1 rounded-xl border border-slate-700">
              <button
                onClick={() => setActiveTab('chat')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                  activeTab === 'chat' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Chat</span>
              </button>
              <button
                onClick={() => setActiveTab('scratchpad')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                  activeTab === 'scratchpad' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Visual Canvas</span>
              </button>
            </div>

            <button
              onClick={() => setIsAITutorOpen(false)}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        {activeTab === 'chat' ? (
          <div className="flex-1 flex flex-col min-h-0 bg-slate-950/60">
            {/* Quick Prompt Chips */}
            <div className="p-3 border-b border-slate-800/80 flex items-center gap-2 overflow-x-auto text-xs scrollbar-none">
              <span className="text-[11px] font-semibold text-slate-500 shrink-0">Try asking:</span>
              <button
                onClick={() => handleUserPrompt("Why can't I just add denominators like 1/3 + 1/4 = 2/7?")}
                className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:border-indigo-500 text-xs shrink-0 transition-colors"
              >
                🍕 Why unlike denominators need common size?
              </button>
              <button
                onClick={() => handleUserPrompt("How do I multiply 0.3 by 0.2 without getting confused?")}
                className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:border-indigo-500 text-xs shrink-0 transition-colors"
              >
                🔢 Decimal point placement trick
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
              {messages.map((msg) => {
                const isUser = msg.sender === 'user';
                return (
                  <div key={msg.id} className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
                    {!isUser && (
                      <div className="h-8 w-8 rounded-xl bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-indigo-400 shrink-0">
                        <Bot className="w-4 h-4" />
                      </div>
                    )}
                    <div className={`max-w-[85%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed space-y-2 ${
                      isUser 
                        ? 'bg-indigo-600 text-white rounded-tr-none' 
                        : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none'
                    }`}>
                      <p className="whitespace-pre-line">{msg.text}</p>
                      
                      {!isUser && (
                        <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                          <span className="text-[10px] text-slate-500">{msg.timestamp}</span>
                          <button
                            onClick={() => handleSpeak(msg.text)}
                            className="flex items-center gap-1 text-slate-400 hover:text-indigo-300 transition-colors"
                            title="Read Aloud"
                          >
                            {isSpeaking ? <VolumeX className="w-3.5 h-3.5 text-indigo-400" /> : <Volume2 className="w-3.5 h-3.5" />}
                            <span>{isSpeaking ? "Stop" : "Listen"}</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex gap-3 justify-start items-center">
                  <div className="h-8 w-8 rounded-xl bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl px-4 py-2.5 flex items-center gap-1.5 text-xs text-slate-400">
                    <span className="h-2 w-2 bg-indigo-400 rounded-full animate-bounce" />
                    <span className="h-2 w-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="h-2 w-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Hint Scaffolding Ladder Bar */}
            <div className="px-4 py-2.5 bg-slate-900/90 border-t border-slate-800/80 flex items-center justify-between text-xs">
              <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                <Lightbulb className="w-3.5 h-3.5 text-amber-400" /> Hint Ladder:
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleHintLadder(1)}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-medium border border-slate-700"
                >
                  1. Nudge
                </button>
                <button
                  onClick={() => handleHintLadder(2)}
                  className="px-2.5 py-1 rounded-lg bg-indigo-950 hover:bg-indigo-900 text-indigo-300 text-[11px] font-medium border border-indigo-800"
                >
                  2. Visual Anchor
                </button>
                <button
                  onClick={() => handleHintLadder(3)}
                  className="px-2.5 py-1 rounded-lg bg-emerald-950 hover:bg-emerald-900 text-emerald-300 text-[11px] font-medium border border-emerald-800"
                >
                  3. Full Step
                </button>
              </div>
            </div>

            {/* Input Bar */}
            <div className="p-3 sm:p-4 bg-slate-900 border-t border-slate-800">
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  handleUserPrompt(inputMessage);
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder={t.aiTutor.askPlaceholder}
                  className="flex-1 bg-slate-950 border border-slate-700 rounded-2xl px-4 py-3 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  disabled={!inputMessage.trim()}
                  className="p-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed rounded-2xl text-white font-semibold transition-all shadow-lg shadow-indigo-600/30"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        ) : (
          /* Scratchpad Visual Canvas */
          <div className="flex-1 flex flex-col bg-slate-950 p-4 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="text-slate-400">Color:</span>
                {['#818cf8', '#34d399', '#fbbf24', '#f87171', '#ffffff'].map(c => (
                  <button
                    key={c}
                    onClick={() => setStrokeColor(c)}
                    style={{ backgroundColor: c }}
                    className={`h-5 w-5 rounded-full border-2 ${
                      strokeColor === c ? 'border-white scale-110' : 'border-transparent'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={clearCanvas}
                className="flex items-center gap-1 px-3 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-rose-400 border border-slate-800 text-xs font-semibold"
              >
                <Eraser className="w-3.5 h-3.5" /> Clear Canvas
              </button>
            </div>

            <div className="flex-1 bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden relative touch-none">
              <canvas
                ref={canvasRef}
                width={600}
                height={420}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                className="w-full h-full cursor-crosshair"
              />
              <div className="absolute bottom-3 left-3 text-[11px] text-slate-500 pointer-events-none">
                💡 Sketch fraction bars, number lines, or arithmetic notes freely here.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
