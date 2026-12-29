import type { ExamProject, ExamTask } from './examMode';
import type { ProjectData } from './examTypes';
import type { ExamWizardCandidate } from './examWizardCandidates';
import { deterministicIdWithPrefix } from './randomServices';
import { stripProjectConfigsForExam } from './examGenerator';

const DEFAULT_DURATION_BY_TASK_COUNT = (count: number) =>
  count > 150 ? 120 : count > 100 ? 90 : count > 50 ? 60 : 30;

/**
 * Builds an ExamProject from the wizard candidates the teacher selected.
 * Only selected candidates become tasks; device configs are stripped from
 * the stored project data so students start with blank devices.
 */
export function buildExamFromSelection(
  projectData: ProjectData,
  selectedCandidateIds: string[],
  allCandidates: ExamWizardCandidate[],
  language: 'tr' | 'en'
): ExamProject {
  const isTr = language === 'tr';
  const selected = allCandidates.filter((c) => selectedCandidateIds.includes(c.id));

  let tasks: ExamTask[] = selected.map((candidate) => ({
    id: candidate.id,
    title: candidate.title,
    description: candidate.description,
    weight: candidate.weight,
    checkType: candidate.checkType,
    checkParams: candidate.checkParams,
    completed: false,
  }));

  // Smart weight balancing consistent with the auto-convert generator.
  if (tasks.length > 0) {
    const highPriorityPatterns = [
      'ip route ', 'ip routing', 'router rip', 'router ospf',
      'static route', 'statik rota',
      'enable secret',
      'switchport mode trunk', 'trunk',
      'port-security', 'port security',
      'no switchport', 'routed port',
      'ip dhcp pool',
    ];
    const mediumPriorityPatterns = [
      ' vlan', 'VLAN',
      'switchport access vlan',
      'dhcp', 'DHCP',
      'dns-server', 'dns server', 'dns record', 'DNS',
      'vtp mode', 'VTP',
      'username', 'kullanıcı',
      'line con', 'line vty', 'console şifre', 'vty şifre',
      'ip host', 'ip domain',
      'service dhcp', 'ssh',
      'password-encryption', 'password encryption',
    ];

    tasks.forEach((t) => {
      const text = `${t.title.tr} ${t.title.en} ${t.checkParams?.commandPattern || ''} ${t.checkParams?.configKey || ''}`;
      const isHigh = highPriorityPatterns.some((p) => text.includes(p));
      const isMedium = mediumPriorityPatterns.some((p) => text.includes(p));
      t.weight = isHigh ? 3 : isMedium ? 2 : 1;
    });

    const rawTotal = tasks.reduce((sum, t) => sum + t.weight, 0);
    if (rawTotal > 0) {
      let assigned = 0;
      tasks.forEach((t, i) => {
        const scaled = Math.round((t.weight / rawTotal) * 100);
        t.weight = scaled;
        assigned += scaled;
        if (i === tasks.length - 1) {
          const diff = 100 - assigned;
          if (diff !== 0) t.weight += diff;
        }
      });
    }
    tasks.forEach((t) => { if (t.weight <= 0) t.weight = 1; });
    const finalTotal = tasks.reduce((sum, t) => sum + t.weight, 0);
    if (finalTotal !== 100 && tasks.length > 0) {
      tasks[tasks.length - 1].weight += 100 - finalTotal;
    }
  }

  tasks = tasks.map((task) => ({ ...task, completed: false, completedAt: undefined }));

  const exam: ExamProject = {
    id: `exam-wizard-${deterministicIdWithPrefix('wz')}`,
    tag: isTr ? 'SİHIRBAZ SINAVI' : 'WIZARD EXAM',
    title: isTr ? 'JSON Projesi Sınavı' : 'JSON Project Exam',
    description: isTr
      ? 'JSON dosyasından seçilen cihaz görevleriyle oluşturulan sınav.'
      : 'Exam created from selected device tasks in a JSON project.',
    level: 'intermediate',
    isExam: true,
    isCustom: true,
    tasks,
    durationMinutes: DEFAULT_DURATION_BY_TASK_COUNT(tasks.length),
    difficulty: 'intermediate',
    data: stripProjectConfigsForExam(projectData) as unknown as NonNullable<ExamProject['data']>,
  };

  return exam;
}
