import type { ExamProject, ExamTask } from './examMode';
import type { ProjectData } from './examTypes';
import type { ExamWizardCandidate } from './examWizardCandidates';
import { deterministicIdWithPrefix } from './randomServices';
import { stripProjectConfigsForExam } from './examGenerator';

const DEFAULT_DURATION_BY_TASK_COUNT = (count: number) =>
  count > 150 ? 120 : count > 100 ? 90 : count > 50 ? 60 : 30;

export type PasswordFieldKind =
  | 'enable-secret'
  | 'enable-password'
  | 'console-password'
  | 'vty-password'
  | 'username-secret';

const USERNAME_SECRET_HASH_RE = /^(username\s+.+\s+secret)\s+5\s+\S+$/i;

export function getCandidatePasswordFieldKind(candidate: ExamWizardCandidate): PasswordFieldKind | null {
  if (candidate.category === 'security') {
    if (candidate.title.en === 'Enable Secret') return 'enable-secret';
    if (candidate.title.en === 'Enable Password') return 'enable-password';
    if (candidate.title.en === 'Console Password') return 'console-password';
    if (candidate.title.en === 'VTY Password') return 'vty-password';
  }
  const cmd = candidate.checkParams?.commandPattern ?? '';
  if (candidate.category === 'command' && USERNAME_SECRET_HASH_RE.test(cmd)) {
    return 'username-secret';
  }
  return null;
}

function applyPasswordOverride(task: ExamTask, candidate: ExamWizardCandidate, rawPassword: string): ExamTask {
  const password = rawPassword.trim();
  if (!password) return task;
  const kind = getCandidatePasswordFieldKind(candidate);
  if (!kind) return task;

  if (kind === 'enable-secret') {
    return {
      ...task,
      description: {
        tr: `${candidate.deviceId} üzerinde enable secret şifresini "${password}" olarak belirleyin.`,
        en: `Set enable secret password to "${password}" on ${candidate.deviceId}.`,
      },
      checkParams: {
        ...task.checkParams,
        commandPattern: `enable secret ${password}`,
      },
    };
  }
  if (kind === 'enable-password') {
    return {
      ...task,
      description: {
        tr: `${candidate.deviceId} üzerinde enable password şifresini "${password}" olarak belirleyin.`,
        en: `Set the enable password to "${password}" on ${candidate.deviceId}.`,
      },
      checkParams: {
        ...task.checkParams,
        commandPattern: `enable password ${password}`,
      },
    };
  }
  if (kind === 'console-password') {
    return {
      ...task,
      description: {
        tr: `${candidate.deviceId} üzerinde console hattına "${password}" şifresini ve login komutunu ekleyin.`,
        en: `Set console line password to "${password}" and login on ${candidate.deviceId}.`,
      },
    };
  }
  if (kind === 'vty-password') {
    return {
      ...task,
      description: {
        tr: `${candidate.deviceId} üzerinde VTY hatlarına "${password}" şifresini ve login komutunu ekleyin.`,
        en: `Set VTY line password to "${password}" and login on ${candidate.deviceId}.`,
      },
    };
  }
  // username-secret
  const oldCmd = candidate.checkParams?.commandPattern ?? '';
  const newCmd = oldCmd.replace(USERNAME_SECRET_HASH_RE, `$1 ${password}`);
  return {
    ...task,
    title: {
      tr: `${candidate.deviceId} komutu: ${newCmd}`,
      en: `${candidate.deviceId} command: ${newCmd}`,
    },
    description: {
      tr: `${candidate.deviceId} üzerinde "${newCmd}" komutunu çalıştırın.`,
      en: `Execute "${newCmd}" on ${candidate.deviceId}.`,
    },
    checkParams: {
      ...task.checkParams,
      commandPattern: newCmd,
    },
  };
}

/**
 * Builds an ExamProject from the wizard candidates the teacher selected.
 * Only selected candidates become tasks; device configs are stripped from
 * the stored project data so students start with blank devices.
 */
export function buildExamFromSelection(
  projectData: ProjectData,
  selectedCandidateIds: string[],
  allCandidates: ExamWizardCandidate[],
  language: 'tr' | 'en',
  passwordOverrides?: Record<string, string>
): ExamProject {
  const isTr = language === 'tr';
  const selected = allCandidates.filter((c) => selectedCandidateIds.includes(c.id));

  let tasks: ExamTask[] = selected.map((candidate) => {
    const baseTask: ExamTask = {
      id: candidate.id,
      title: candidate.title,
      description: candidate.description,
      weight: candidate.weight,
      checkType: candidate.checkType,
      checkParams: candidate.checkParams,
      completed: false,
    };
    const override = passwordOverrides?.[candidate.id];
    return override ? applyPasswordOverride(baseTask, candidate, override) : baseTask;
  });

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
