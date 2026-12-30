import { describe, it, expect } from 'vitest';
import { generateExamFromProject, stripProjectConfigsForExam } from '@/lib/network/examGenerator';
import type { ProjectData } from '@/lib/network/examTypes';
import { getExamWizardCandidates } from '@/lib/network/examWizardCandidates';

const configuredProject = {
  version: '1.0',
  devices: [
    {
      id: 'sw-1',
      type: 'switchL2',
      name: 'SW-1',
      ip: '10.0.0.2',
      subnet: '255.255.255.0',
      gateway: '10.0.0.1',
      dns: '8.8.8.8',
      ipConfigMode: 'static',
      state: { hostname: 'SW-1' },
    },
  ],
  deviceOutputs: [{ deviceId: 'sw-1', lines: ['output'] }],
  pcOutputs: [{ lines: ['pc output'] }],
  pcHistories: [{ entries: [1, 2, 3] }],
  tasks: [{ id: 'old-task', title: { tr: 'x', en: 'x' }, checkType: 'command', completed: true }],
  steps: [{ id: 'old-step', title: { tr: 'y', en: 'y' }, checkType: 'command', completed: false }],
  topology: {
    devices: [
      {
        id: 'pc-1',
        type: 'pc',
        name: 'PC-1',
        ip: '192.168.1.10',
        subnet: '255.255.255.0',
        gateway: '192.168.1.1',
        dns: '192.168.1.53',
        ipv6: 'fe80::1',
        ipv6Prefix: '64',
        ipv6Gateway: 'fe80::ffff',
        ipv6Auto: true,
        dhcp: true,
        ipConfigMode: 'dhcp',
        vlan: 10,
        services: { dns: { enabled: true } },
        state: { hostname: 'PC-1' },
      },
      { id: 'sw-1', type: 'switchL2', name: 'SW-1' },
    ],
    connections: [
      { sourceDeviceId: 'pc-1', sourcePort: 'eth0', targetDeviceId: 'sw-1', targetPort: 'fa0/1', cableType: 'straight' },
    ],
    notes: [
      { id: 'n1', text: 'note text', x: 0, y: 0, width: 10, height: 10, color: '#fff', font: 'monospace', fontSize: 12, opacity: 1 },
    ],
    zoom: 1.5,
    pan: { x: 10, y: 20 },
  },
  cableInfo: { connected: true, cableType: 'straight', sourceDevice: 'pc-1', targetDevice: 'sw-1' },
} as unknown as ProjectData;

describe('stripProjectConfigsForExam', () => {
  it('removes every configuration field from topology devices', () => {
    const cleaned = stripProjectConfigsForExam(configuredProject);
    const pc = cleaned.topology?.devices?.find(d => d.id === 'pc-1') as Record<string, unknown> | undefined;
    expect(pc).toBeDefined();
    for (const key of ['ip', 'subnet', 'gateway', 'dns', 'ipv6', 'ipv6Prefix', 'ipv6Gateway', 'ipv6Auto', 'dhcp', 'ipConfigMode', 'vlan', 'services', 'state']) {
      expect(pc, `topology device still has ${key}`).not.toHaveProperty(key);
    }
    // Identity fields must survive so the student still sees the device.
    expect(pc?.id).toBe('pc-1');
    expect(pc?.name).toBe('PC-1');
    expect(pc?.type).toBe('pc');
  });

  it('removes configuration fields from the devices collection too', () => {
    const cleaned = stripProjectConfigsForExam(configuredProject);
    const sw = cleaned.devices?.find(d => d.id === 'sw-1') as Record<string, unknown> | undefined;
    expect(sw).toBeDefined();
    for (const key of ['ip', 'subnet', 'gateway', 'dns', 'ipv6', 'ipv6Prefix', 'ipv6Gateway', 'ipv6Auto', 'dhcp', 'ipConfigMode', 'vlan', 'services', 'state']) {
      expect(sw, `device still has ${key}`).not.toHaveProperty(key);
    }
    expect(sw?.name).toBe('Switch1');
  });

  it('clears outputs, histories and pre-existing tasks/steps', () => {
    const cleaned = stripProjectConfigsForExam(configuredProject);
    expect(cleaned.deviceOutputs).toEqual([]);
    expect(cleaned.pcOutputs).toEqual([]);
    expect(cleaned.pcHistories).toEqual([]);
    expect(cleaned.tasks).toBeUndefined();
    expect(cleaned.steps).toBeUndefined();
  });

  it('preserves topology structure: connections, notes, view state and other fields', () => {
    const cleaned = stripProjectConfigsForExam(configuredProject);
    expect(cleaned.topology?.connections).toHaveLength(1);
    expect(cleaned.topology?.connections?.[0].sourceDeviceId).toBe('pc-1');
    expect(cleaned.topology?.notes).toHaveLength(1);
    expect(cleaned.topology?.devices).toHaveLength(2);
    expect(cleaned.cableInfo?.connected).toBe(true);
    expect(cleaned.version).toBe('1.0');
  });

  it('does not mutate the source project', () => {
    const snapshot = JSON.stringify(configuredProject);
    stripProjectConfigsForExam(configuredProject);
    expect(JSON.stringify(configuredProject)).toBe(snapshot);
  });

  it('handles projects without topology or devices', () => {
    const cleaned = stripProjectConfigsForExam({} as ProjectData);
    expect(cleaned.devices).toBeUndefined();
    expect(cleaned.topology).toBeUndefined();
    expect(cleaned.deviceOutputs).toEqual([]);
  });
});

describe('generateExamFromProject — edge cases', () => {
  it('omits unchanged line timeouts and generated global defaults but retains changed settings', () => {
    const project: ProjectData = {
      devices: [{ id: 'switch-1', type: 'switchL2', state: {
        runningConfig: [
          'version 15.0', 'no service pad', 'service timestamps debug datetime msec',
          'service timestamps log datetime msec', 'spanning-tree mode pvst',
          'line con 0', ' exec-timeout 10 0', '!',
          'line vty 0 4', ' password cisco', ' exec-timeout 15 0', '!',
          'line vty 5 15', ' exec-timeout 10', '!',
          'spanning-tree mode rapid-pvst',
        ],
      } }],
      topology: { devices: [{ id: 'switch-1', type: 'switchL2' }], connections: [] },
    };
    for (const items of [generateExamFromProject(project, 'en').tasks, getExamWizardCandidates(project, 'en')]) {
      const commands = items.map((item) => item.checkParams?.commandPattern);
      expect(commands).not.toContain('exec-timeout 10 0');
      expect(commands).not.toContain('exec-timeout 10');
      expect(commands).not.toContain('line con 0');
      expect(commands).not.toContain('line vty 5 15');
      expect(commands).not.toContain('version 15.0');
      expect(commands).not.toContain('no service pad');
      expect(commands).not.toContain('service timestamps debug datetime msec');
      expect(commands).not.toContain('service timestamps log datetime msec');
      expect(commands).not.toContain('spanning-tree mode pvst');
      expect(commands).toContain('line vty 0 4');
      expect(commands).toContain('password cisco');
      expect(commands).toContain('exec-timeout 15 0');
      expect(commands).toContain('spanning-tree mode rapid-pvst');
    }
  });

  it('omits default commands for disconnected physical ports in both conversion paths', () => {
    const project: ProjectData = {
      devices: [{ id: 'switch-1', type: 'switchL2', state: {
        runningConfig: [
          'interface GigabitEthernet0/2', ' switchport mode dynamic auto', ' no shutdown', '!',
          'interface GigabitEthernet0/1', ' switchport mode dynamic auto', ' no shutdown', '!',
          'interface FastEthernet0/3', ' description reserved', ' no shutdown', '!',
          'interface Vlan1', ' no shutdown', '!', 'hostname SW1',
        ],
      } }],
      topology: {
        devices: [{ id: 'switch-1', type: 'switchL2' }],
        connections: [{ sourceDeviceId: 'pc-1', sourcePort: 'eth0', targetDeviceId: 'switch-1', targetPort: 'gi0/1', cableType: 'straight', active: false }],
      },
    };
    const generated = generateExamFromProject(project, 'en').tasks;
    const candidates = getExamWizardCandidates(project, 'en');
    for (const items of [generated, candidates]) {
      const commands = items.map((item) => item.checkParams?.commandPattern);
      expect(commands).not.toContain('interface GigabitEthernet0/2');
      expect(commands).toContain('interface GigabitEthernet0/1');
      expect(commands).toContain('switchport mode dynamic auto');
      expect(commands).toContain('interface FastEthernet0/3');
      expect(commands).toContain('description reserved');
      expect(commands).toContain('interface Vlan1');
      expect(commands).toContain('no shutdown');
      expect(commands).toContain('hostname SW1');
    }
    const disconnectedOnly = { ...project, topology: { ...project.topology!, connections: [] } };
    for (const items of [generateExamFromProject(disconnectedOnly, 'en').tasks, getExamWizardCandidates(disconnectedOnly, 'en')]) {
      const commands = items.map((item) => item.checkParams?.commandPattern);
      expect(commands).not.toContain('switchport mode dynamic auto');
      expect(commands).not.toContain('interface GigabitEthernet0/1');
      expect(commands.filter((command) => command === 'no shutdown')).toHaveLength(1);
    }
  });

  it('returns an empty exam for an empty project', () => {
    const exam = generateExamFromProject({} as ProjectData, 'en');
    expect(exam.isExam).toBe(true);
    expect(exam.tasks).toEqual([]);
    expect(exam.durationMinutes).toBe(30);
    expect(exam.isCustom).toBe(true);
  });

  it('deduplicates pre-existing tasks and clears completion state', () => {
    const projectData = {
      tasks: [
        { id: 'a', title: { tr: 'T', en: 'T' }, checkType: 'command', checkParams: { commandPattern: 'hostname SW1' }, completed: false, completedAt: new Date('2024-01-01') },
        { id: 'b', title: { tr: 'T2', en: 'T2' }, checkType: 'command', checkParams: { commandPattern: 'hostname SW1' }, completed: false },
      ],
      topology: { devices: [], connections: [] },
    } as unknown as ProjectData;

    const exam = generateExamFromProject(projectData, 'en');
    const hostnameTasks = exam.tasks.filter(t => t.checkParams?.commandPattern === 'hostname SW1');
    // 'a' survives; 'b' is deduplicated by identical checkType+checkParams.
    expect(hostnameTasks).toHaveLength(1);
    expect(hostnameTasks[0].id).toBe('a');
    expect(hostnameTasks[0].completed).toBe(false);
    expect(hostnameTasks[0].completedAt).toBeUndefined();
  });

  it('assigns deterministic task ids when source tasks lack them', () => {
    const projectData = {
      tasks: [
        { title: { tr: 'T', en: 'T' }, checkType: 'manual', completed: false },
      ],
      topology: { devices: [], connections: [] },
    } as unknown as ProjectData;

    const exam = generateExamFromProject(projectData, 'en');
    expect(exam.tasks).toHaveLength(1);
    expect(exam.tasks[0].id).toMatch(/^task-/);
  });

  it('produces a stripped exam data payload with no leaked configs', () => {
    const exam = generateExamFromProject(configuredProject, 'en');
    const data = exam.data as unknown as ProjectData;
    expect(data.tasks).toBeUndefined();
    expect(data.steps).toBeUndefined();
    expect(data.deviceOutputs).toEqual([]);
    const pc = data.topology?.devices?.find(d => d.id === 'pc-1') as Record<string, unknown> | undefined;
    expect(pc).not.toHaveProperty('ip');
    expect(pc).not.toHaveProperty('services');
  });

  it('localises title and description for tr', () => {
    const exam = generateExamFromProject(configuredProject, 'tr');
    expect(exam.title).toBe('Dönüştürülmüş Sınav');
    expect(exam.tag).toBe('ÖZEL SINAV');
  });

  it('scales duration buckets by task count', () => {
    const manyTasks = Array.from({ length: 60 }, (_, i) => ({
      id: `t${i}`,
      title: { tr: `T${i}`, en: `T${i}` },
      checkType: 'manual' as const,
      checkParams: { commandPattern: `unique-cmd-${i}` },
      completed: false,
    }));
    const exam = generateExamFromProject(
      { tasks: manyTasks, topology: { devices: [], connections: [] } } as unknown as ProjectData,
      'en'
    );
    expect(exam.durationMinutes).toBe(60);
    expect(exam.tasks).toHaveLength(60);
    expect(exam.tasks.reduce((s, t) => s + t.weight, 0)).toBe(100);
  });
});
