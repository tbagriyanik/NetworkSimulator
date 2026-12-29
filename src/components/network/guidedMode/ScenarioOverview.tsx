'use client';

import { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, ChevronDown, Clock3, Lightbulb, Target } from 'lucide-react';
import type { GuidedProject, GuidedStep } from '@/lib/network/guidedMode';

interface ScenarioOverviewProps {
  project: GuidedProject;
  language: 'tr' | 'en';
}

type Skill = 'ipv4' | 'vlan' | 'routing' | 'cli' | 'troubleshooting';

const skillLabels: Record<Skill, { tr: string; en: string }> = {
  ipv4: { tr: 'IPv4 adresleme', en: 'IPv4 addressing' },
  vlan: { tr: 'VLAN', en: 'VLAN' },
  routing: { tr: 'Routing', en: 'Routing' },
  cli: { tr: 'CLI kullanımı', en: 'CLI usage' },
  troubleshooting: { tr: 'Hata çözme', en: 'Troubleshooting' },
};

function getSkill(step: GuidedStep, project: GuidedProject): Skill {
  const text = `${project.title} ${project.description} ${project.tag} ${step.title.tr} ${step.description.tr}`.toLowerCase();
  if (step.checkType === 'faultResolved' || /hata|arıza|troubleshoot|fault|acl/.test(text)) return 'troubleshooting';
  if (step.checkType === 'routingConverged' || /routing|route|ospf|rip|eigrp|yönlendirme/.test(text)) return 'routing';
  if (/vlan|trunk/.test(text)) return 'vlan';
  if (step.checkType === 'command' || /cli|komut|command|terminal|hostname|shutdown/.test(text)) return 'cli';
  return 'ipv4';
}

function getSkills(project: GuidedProject): Array<{ skill: Skill; value: number }> {
  return (Object.keys(skillLabels) as Skill[]).map((skill) => {
    const steps = project.steps.filter((step) => getSkill(step, project) === skill);
    if (steps.length === 0) return { skill, value: 0 };
    const completed = steps.filter((step) => step.completed).length;
    return { skill, value: Math.round((completed / steps.length) * 100) };
  });
}

export function ScenarioOverview({ project, language }: ScenarioOverviewProps) {
  const [open, setOpen] = useState(false);
  const isTr = language === 'tr';
  const skills = useMemo(() => getSkills(project), [project]);
  const hints = project.steps
    .map((step) => step.hint[language])
    .filter(Boolean)
    .slice(0, 3);

  return (
    <div className="mx-3 mt-2 rounded-lg border border-secondary-200 dark:border-secondary-700 bg-secondary-50/60 dark:bg-secondary-900/40">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-bold text-secondary-800 dark:text-secondary-200 hover:bg-secondary-100/70 dark:hover:bg-secondary-800/60 rounded-lg transition-colors"
        aria-expanded={open}
      >
        <span className="flex items-center gap-2"><BookOpen className="h-3.5 w-3.5 text-primary-500" />{isTr ? 'Senaryo özeti ve beceriler' : 'Scenario overview and skills'}</span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-secondary-500 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="max-h-56 overflow-y-auto overscroll-contain space-y-3 border-t border-secondary-200 dark:border-secondary-700 px-3 py-2.5 text-[11px]">
          <div className="grid grid-cols-2 gap-2 text-secondary-600 dark:text-secondary-300">
            <div className="flex gap-1.5"><Target className="h-3.5 w-3.5 text-primary-500" /><span><b>{isTr ? 'Amaç' : 'Goal'}:</b> {project.description}</span></div>
            <div className="flex gap-1.5"><Clock3 className="h-3.5 w-3.5 text-primary-500" /><span><b>{isTr ? 'Süre' : 'Time'}:</b> {project.estimatedTimeMinutes} {isTr ? 'dk' : 'min'}</span></div>
          </div>

          <div className="text-secondary-600 dark:text-secondary-300"><b>{isTr ? 'Gerekli bilgiler' : 'Prerequisites'}:</b> {project.difficulty === 'beginner' ? (isTr ? 'Temel cihaz kullanımı ve IP kavramı.' : 'Basic device usage and IP concepts.') : project.difficulty === 'intermediate' ? (isTr ? 'IPv4 adresleme ve temel CLI bilgisi.' : 'IPv4 addressing and basic CLI knowledge.') : (isTr ? 'CLI, subnetting ve temel yönlendirme bilgisi.' : 'CLI, subnetting and basic routing knowledge.')}</div>

          <div>
            <div className="mb-1 font-bold text-secondary-700 dark:text-secondary-200">{isTr ? 'Görevler' : 'Tasks'}</div>
            <ol className="space-y-1 text-secondary-600 dark:text-secondary-300">
              {project.steps.slice(0, 5).map((step, index) => (
                <li key={step.id} className="flex gap-1.5">
                  {step.completed ? <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success-500" /> : <span className="w-3.5 shrink-0 text-center text-secondary-400">{index + 1}.</span>}
                  <span>{step.title[language]}</span>
                </li>
              ))}
              {project.steps.length > 5 && <li className="text-secondary-400">+{project.steps.length - 5} {isTr ? 'görev daha' : 'more tasks'}</li>}
            </ol>
          </div>

          <div>
            <div className="mb-1 font-bold text-secondary-700 dark:text-secondary-200">{isTr ? 'Beceri özeti' : 'Skill summary'}</div>
            <div className="space-y-1.5">
              {skills.map(({ skill, value }) => (
                <div key={skill}>
                  <div className="mb-0.5 flex justify-between text-secondary-600 dark:text-secondary-300">
                    <span>{skillLabels[skill][language]}</span><span className="font-mono font-bold">%{value}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-secondary-200 dark:bg-secondary-700"><div className="h-full rounded-full bg-gradient-to-r from-primary-500 to-success-500 transition-all" style={{ width: `${value}%` }} /></div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-md bg-warning-50 px-2 py-1.5 text-secondary-600 dark:bg-warning-950/30 dark:text-secondary-300">
            <div className="mb-1 flex items-center gap-1 font-bold"><Lightbulb className="h-3.5 w-3.5 text-warning-500" />{isTr ? 'Hata ipuçları' : 'Troubleshooting hints'}</div>
            <ul className="list-inside list-disc space-y-0.5">{hints.map((hint, index) => <li key={`${hint}-${index}`}>{hint}</li>)}</ul>
          </div>
          <div className="text-secondary-500 dark:text-secondary-400"><b>{isTr ? 'Başarı kriteri' : 'Success criteria'}:</b> {isTr ? 'Tüm görevleri tamamlayıp hedef puana ulaşın.' : 'Complete all tasks and reach the target score.'}</div>
        </div>
      )}
    </div>
  );
}
