import React, { useState } from 'react';
import { pedagogicalTemplates } from '../../data/mockDatabase';
import { useLanguage } from '../../context/LanguageContext';
import { 
  ArrowLeft, 
  Lightbulb, 
  Sparkles, 
  Layers, 
  FileText, 
  Printer, 
  BookOpen, 
  CheckCircle2, 
  Copy, 
  Share2, 
  Compass, 
  Download,
  Plus
} from 'lucide-react';

export const InnovationHub = ({ onBack }) => {
  const { lang, t } = useLanguage();
  const [selectedTemplate, setSelectedTemplate] = useState(pedagogicalTemplates[0]);
  const [copiedTier, setCopiedTier] = useState(null);
  const [customSubject, setCustomSubject] = useState("Mathematics");
  const [customGrade, setCustomGrade] = useState("Grade 6");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleCopy = (tierKey, text) => {
    navigator.clipboard.writeText(text);
    setCopiedTier(tierKey);
    setTimeout(() => setCopiedTier(null), 2000);
  };

  const handleGenerateCustomLesson = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setSelectedTemplate({
        id: `custom-${Date.now()}`,
        title: `Dynamic Scaffolding for ${customSubject} (${customGrade})`,
        subject: customSubject,
        gradeLevel: customGrade,
        gapTarget: "Conceptual Transfer & Application Gaps",
        description: `Automated pedagogical sequence balancing concrete manipulatives, pictorial representations, and abstract problem formulation.`,
        phases: [
          { step: 1, name: "Concrete Tactile Stage", duration: "12 mins", instruction: `Use physical counters or relatable kitchen objects to ground the core ${customSubject} idea.` },
          { step: 2, name: "Pictorial Scaffolding", duration: "15 mins", instruction: `Translate physical models into color-coded 2D diagrams with step arrows.` },
          { step: 3, name: "Abstract Socratic Formulation", duration: "15 mins", instruction: `Students formalize mathematical equations and justify reasoning in pairs.` }
        ],
        printableWorksheetTiers: {
          tier1: "Foundational: Step-by-step visual models with direct hints",
          tier2: "Guided: Partially completed problems with error-checking cues",
          tier3: "Extension: Multi-step real-world application challenge"
        }
      });
    }, 800);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fadeIn py-2">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 flex items-center gap-1.5 transition-colors w-fit"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Teacher Radar</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="px-4 py-2 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 text-xs font-bold flex items-center gap-1.5 transition-all"
          >
            <Printer className="w-4 h-4" />
            <span>Print Differentiated Playbook</span>
          </button>
        </div>
      </div>

      {/* Hero Banner */}
      <div className="glass-panel border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-3 bg-gradient-to-r from-emerald-950/40 via-slate-900/90 to-slate-900/90 shadow-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI-Assisted Pedagogical Studio</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white">Teacher Innovation Hub</h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
          Generate evidence-grounded lesson plans, 3-tiered differentiated student worksheets (Foundational, Guided, Challenge), and multi-sensory remediation scaffolds.
        </p>
      </div>

      {/* Interactive Generator & Template Selector */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Template Selector & Custom Generator */}
        <div className="space-y-6">
          <div className="glass-panel border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-400" />
              <span>Evidence-Based Lesson Blueprints</span>
            </h3>

            <div className="space-y-2.5">
              {pedagogicalTemplates.map((tpl) => {
                const isSelected = selectedTemplate.id === tpl.id;
                return (
                  <button
                    key={tpl.id}
                    onClick={() => setSelectedTemplate(tpl)}
                    className={`w-full text-left p-3.5 rounded-2xl border text-xs transition-all ${
                      isSelected
                        ? 'bg-emerald-950/50 border-emerald-500 text-white shadow-lg shadow-emerald-950/40 ring-1 ring-emerald-500/40 font-bold'
                        : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <p className="font-bold text-white leading-snug">{tpl.title}</p>
                    <p className="text-[10px] text-slate-400 mt-1">{tpl.subject} &bull; {tpl.gradeLevel}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom AI Lesson Planner Form */}
          <div className="glass-panel border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-indigo-400" />
              <span>Generate Custom Tiered Plan</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Subject Area</label>
                <select
                  value={customSubject}
                  onChange={(e) => setCustomSubject(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                >
                  <option value="Mathematics">Mathematics (Fractions, Algebra, Decimals)</option>
                  <option value="Science">Science (Physics, Biology, Experiments)</option>
                  <option value="English Language">English (Reading, Grammar, Syntax)</option>
                  <option value="Cognitive Reasoning">Cognitive & Working Memory Skills</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Target Cohort</label>
                <select
                  value={customGrade}
                  onChange={(e) => setCustomGrade(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                >
                  <option value="Grade 5">Grade 5 Cohort</option>
                  <option value="Grade 6">Grade 6 Cohort</option>
                  <option value="Grade 7">Grade 7 Cohort</option>
                  <option value="Grade 8">Grade 8 Cohort</option>
                </select>
              </div>

              <button
                disabled={isGenerating}
                onClick={handleGenerateCustomLesson}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02]"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isGenerating ? "Synthesizing Scaffolds..." : "Generate AI Lesson Plan"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Selected Lesson Blueprint & Tiered Worksheets */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
              <div>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800">
                  {selectedTemplate.subject} • {selectedTemplate.gradeLevel}
                </span>
                <h2 className="text-xl font-extrabold text-white mt-1.5">{selectedTemplate.title}</h2>
              </div>
              <span className="text-xs text-amber-400 font-semibold bg-amber-950/40 px-3 py-1 rounded-xl border border-amber-900 self-start sm:self-auto">
                Target: {selectedTemplate.gapTarget}
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {selectedTemplate.description}
            </p>

            {/* 3-Phase Delivery Schedule */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Classroom Delivery Roadmap (40-Minute Period)
              </h4>

              <div className="space-y-2.5">
                {selectedTemplate.phases.map((phase) => (
                  <div key={phase.step} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-indigo-300">
                        Step {phase.step}: {phase.name}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">{phase.duration}</span>
                    </div>
                    <p className="text-slate-300 leading-relaxed">{phase.instruction}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 3-Tiered Differentiated Worksheets */}
            <div className="space-y-4 pt-2">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
                <span>3-Tiered Differentiated Worksheet Handouts</span>
                <span className="text-[10px] text-slate-500 font-normal">Ready for Print / LMS</span>
              </h4>

              <div className="space-y-3">
                {/* Tier 1 */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-indigo-400">
                      Tier 1 (Foundational Scaffolding)
                    </span>
                    <button
                      onClick={() => handleCopy('tier1', selectedTemplate.printableWorksheetTiers.tier1)}
                      className="text-[11px] text-slate-400 hover:text-white flex items-center gap-1"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{copiedTier === 'tier1' ? "Copied!" : "Copy"}</span>
                    </button>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {selectedTemplate.printableWorksheetTiers.tier1}
                  </p>
                </div>

                {/* Tier 2 */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-400">
                      Tier 2 (Guided Core Practice)
                    </span>
                    <button
                      onClick={() => handleCopy('tier2', selectedTemplate.printableWorksheetTiers.tier2)}
                      className="text-[11px] text-slate-400 hover:text-white flex items-center gap-1"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{copiedTier === 'tier2' ? "Copied!" : "Copy"}</span>
                    </button>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {selectedTemplate.printableWorksheetTiers.tier2}
                  </p>
                </div>

                {/* Tier 3 */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-purple-400">
                      Tier 3 (Challenge & Extension)
                    </span>
                    <button
                      onClick={() => handleCopy('tier3', selectedTemplate.printableWorksheetTiers.tier3)}
                      className="text-[11px] text-slate-400 hover:text-white flex items-center gap-1"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{copiedTier === 'tier3' ? "Copied!" : "Copy"}</span>
                    </button>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {selectedTemplate.printableWorksheetTiers.tier3}
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
