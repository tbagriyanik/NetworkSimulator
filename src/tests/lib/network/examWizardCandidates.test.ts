import { describe, it, expect } from 'vitest';
import { getConsoleOnlyPcIds, getExamWizardCandidates } from '@/lib/network/examWizardCandidates';
import { buildExamFromSelection } from '@/lib/network/examWizard';
import type { ProjectData } from '@/lib/network/examTypes';

const projectData = {
  devices: [
    {
      id: 'router-1',
      state: {
        hostname: 'R1',
        ipRouting: true,
        staticRoutes: [{ destination: '10.0.0.0', prefixLength: 8 }],
      },
    },
    {
      id: 'switch-1',
      state: {
        hostname: 'SW1',
        vlans: { '10': { id: 10, name: 'Users' } },
        ports: {
          'fa0/1': { id: 'fa0/1', mode: 'access', vlan: 10 },
        },
      },
    },
  ],
  topology: {
    devices: [
      { id: 'pc-1', type: 'pc', name: 'PC-1', ip: '192.168.1.10', subnet: '255.255.255.0', gateway: '192.168.1.1' },
      { id: 'switch-1', type: 'switchL2', name: 'SW1' },
      { id: 'router-1', type: 'router', name: 'R1' },
    ],
    connections: [
      { sourceDeviceId: 'pc-1', sourcePort: 'eth0', targetDeviceId: 'switch-1', targetPort: 'fa0/1', cableType: 'straight' },
    ],
  },
} as unknown as ProjectData;

describe('getExamWizardCandidates', () => {
  it('orders device groups PCs first, then switches, then routers', () => {
    const candidates = getExamWizardCandidates(projectData, 'en');
    const groups = candidates.map((c) => c.deviceType);
    const pcIndex = groups.indexOf('pc');
    const switchIndex = groups.indexOf('switch');
    const routerIndex = groups.indexOf('router');
    expect(pcIndex).toBeGreaterThanOrEqual(0);
    expect(switchIndex).toBeGreaterThanOrEqual(0);
    expect(routerIndex).toBeGreaterThanOrEqual(0);
    expect(pcIndex < switchIndex && switchIndex < routerIndex).toBe(true);
  });

  it('generates hostname, IP and connection candidates', () => {
    const candidates = getExamWizardCandidates(projectData, 'en');
    expect(candidates.some((c) => c.deviceId === 'pc-1' && c.category === 'ip')).toBe(true);
    expect(candidates.some((c) => c.deviceId === 'switch-1' && c.category === 'hostname')).toBe(true);
    expect(candidates.some((c) => c.checkType === 'connection')).toBe(true);
    expect(candidates.some((c) => c.deviceId === 'router-1' && c.category === 'static-route')).toBe(true);
  });

  it('buildExamFromSelection includes only selected candidates and balances weights to 100', () => {
    const all = getExamWizardCandidates(projectData, 'en');
    const selected = [all[0].id];
    const exam = buildExamFromSelection(projectData, selected, all, 'en');
    expect(exam.isExam).toBe(true);
    expect(exam.tasks.length).toBe(1);
    expect(exam.tasks[0].id).toBe(selected[0]);
    const totalWeight = exam.tasks.reduce((sum, t) => sum + t.weight, 0);
    expect(totalWeight).toBe(100);
    expect(exam.data).toBeDefined();
  });

  it('does not offer hostname steps for default device names (Switch, Switch1, Router2, L3-Switch)', () => {
    const defaultHostnameProject = {
      devices: [
        { id: 'sw-default', state: { hostname: 'Switch' } },
        { id: 'sw-numbered', state: { hostname: 'Switch1' } },
        { id: 'sw-numbered2', state: { hostname: 'Switch2' } },
        { id: 'r-default', state: { hostname: 'Router' } },
        { id: 'r-numbered', state: { hostname: 'Router1' } },
        { id: 'l3-default', state: { hostname: 'L3-Switch' } },
        { id: 'l3-numbered', state: { hostname: 'L3-Switch3' } },
      ],
      topology: {
        devices: [
          { id: 'sw-default', type: 'switchL2', name: 'Switch' },
          { id: 'sw-numbered', type: 'switchL2', name: 'Switch1' },
          { id: 'sw-numbered2', type: 'switchL2', name: 'Switch2' },
          { id: 'r-default', type: 'router', name: 'Router' },
          { id: 'r-numbered', type: 'router', name: 'Router1' },
          { id: 'l3-default', type: 'switchL3', name: 'L3-Switch' },
          { id: 'l3-numbered', type: 'switchL3', name: 'L3-Switch3' },
        ],
        connections: [],
      },
    } as unknown as ProjectData;

    const candidates = getExamWizardCandidates(defaultHostnameProject, 'en');
    const hostnameCandidates = candidates.filter((c) => c.category === 'hostname');
    expect(hostnameCandidates.length).toBe(0);
  });

  it('offers hostname steps for custom device names (SWPendik, SW-CORE, R1)', () => {
    const customHostnameProject = {
      devices: [
        { id: 'sw-custom', state: { hostname: 'SWPendik' } },
        { id: 'sw-core', state: { hostname: 'SW-CORE' } },
        { id: 'r-custom', state: { hostname: 'R1' } },
      ],
      topology: {
        devices: [
          { id: 'sw-custom', type: 'switchL2', name: 'SWPendik' },
          { id: 'sw-core', type: 'switchL2', name: 'SW-CORE' },
          { id: 'r-custom', type: 'router', name: 'R1' },
        ],
        connections: [],
      },
    } as unknown as ProjectData;

    const candidates = getExamWizardCandidates(customHostnameProject, 'en');
    const hostnameCandidates = candidates.filter((c) => c.category === 'hostname');
    expect(hostnameCandidates.map((c) => c.deviceId).sort()).toEqual(['r-custom', 'sw-core', 'sw-custom']);
  });
});

const richProjectData = {
  devices: [
    {
      id: 'sw-1',
      state: {
        hostname: 'SW-CORE',
        vlans: {
          '1': { id: 1, name: 'default' },
          '10': { id: 10, name: 'Users' },
          '20': { id: 20 },
          '1002': { id: 1002, name: 'fddi-default' },
        },
        ports: {
          'fa0/1': { id: 'fa0/1', mode: 'trunk', nativeVlan: 10, allowedVlans: [10, 20], description: 'To-R2', portSecurity: { enabled: true } },
          'fa0/2': { id: 'fa0/2', mode: 'access', vlan: 30 },
          'fa0/3': { id: 'fa0/3', mode: 'access', vlan: 1 },
          'fa0/4': { id: 'fa0/4', mode: 'routed', ipAddress: '10.0.0.1', subnetMask: '255.255.255.0' },
          'gi0/1': { id: 'gi0/1', ipAddress: '192.168.10.1', subnetMask: '255.255.255.0', wifi: { ssid: 'CorpWiFi', mode: 'ap' } },
        },
        dhcpPools: { 'LAN-POOL': { network: '192.168.10.0' } },
        services: {
          dns: { enabled: true, records: [{ domain: 'lab.local', address: '192.168.10.1' }] },
          http: { enabled: false },
        },
        security: {
          enableSecret: 'cisco123',
          users: [{ username: 'netadmin' }],
          consoleLine: { password: 'con0' },
          vtyLines: { password: 'vty0', transportInput: ['ssh'] },
          servicePasswordEncryption: true,
        },
        staticRoutes: [{ destination: '172.16.0.0', prefixLength: 16 }],
        ipRouting: true,
        routingProtocol: 'ospf',
        runningConfig: ['banner motd Welcome', '!', 'end', 'exit', 'ip domain-name lab.local'],
      },
    },
    {
      id: 'r-1',
      state: {
        hostname: 'R-EDGE',
        routingProtocol: 'rip',
        staticRoutes: [{ destination: '10.10.0.0', prefixLength: 16 }],
      },
    },
  ],
  topology: {
    devices: [
      { id: 'pc-1', type: 'pc', name: 'PC-1', ip: '192.168.10.50', subnet: '255.255.255.0', gateway: '192.168.10.1', ipConfigMode: 'dhcp' },
      { id: 'sw-1', type: 'switchL2', name: 'SW-CORE' },
      { id: 'r-1', type: 'router', name: 'R-EDGE' },
    ],
    connections: [
      { sourceDeviceId: 'pc-1', sourcePort: 'eth0', targetDeviceId: 'sw-1', targetPort: 'fa0/2', cableType: 'straight', active: true },
      { sourceDeviceId: 'sw-1', sourcePort: 'fa0/1', targetDeviceId: 'r-1', targetPort: 'gi0/0', cableType: 'crossover' },
    ],
    notes: [
      {
        id: 'n1',
        text: 'hostname PC-LAB\nexit',
        x: 0, y: 0, width: 100, height: 100,
        color: '#fff', font: 'monospace', fontSize: 12, opacity: 1,
      },
    ],
  },
} as unknown as ProjectData;

describe('getExamWizardCandidates — device state coverage', () => {
  const candidates = getExamWizardCandidates(richProjectData, 'en');
  const has = (pred: (c: (typeof candidates)[number]) => boolean) => candidates.some(pred);
  const patternOf = (c: (typeof candidates)[number]) => c.checkParams?.commandPattern || '';

  it('creates VLAN candidates but skips default VLAN 1 and reserved 1002-1005', () => {
    expect(has(c => c.category === 'vlan' && patternOf(c) === 'vlan 10')).toBe(true);
    expect(has(c => c.checkParams?.configKey === 'vlans.10.name' && c.checkParams?.configValue === 'Users')).toBe(true);
    expect(has(c => patternOf(c) === 'vlan 20')).toBe(true);
    expect(has(c => patternOf(c) === 'vlan 1')).toBe(false);
    expect(has(c => patternOf(c) === 'vlan 1002')).toBe(false);
  });

  it('creates port candidates for trunk, access, routed, description, port-security and wifi', () => {
    expect(has(c => patternOf(c) === 'switchport mode trunk')).toBe(true);
    expect(has(c => c.checkParams?.configKey === 'ports.fa0/1.nativeVlan' && c.checkParams?.configValue === 10)).toBe(true);
    expect(has(c => c.checkParams?.configKey === 'ports.fa0/1.allowedVlans')).toBe(true);
    expect(has(c => patternOf(c) === 'switchport access vlan 30')).toBe(true);
    expect(has(c => patternOf(c) === 'switchport access vlan 1')).toBe(false);
    expect(has(c => patternOf(c) === 'description To-R2')).toBe(true);
    expect(has(c => patternOf(c) === 'switchport port-security')).toBe(true);
    expect(has(c => patternOf(c) === 'no switchport')).toBe(true);
    expect(has(c => c.checkParams?.configKey === 'ports.gi0/1.wifi.ssid' && c.checkParams?.configValue === 'CorpWiFi')).toBe(true);
  });

  it('groups consecutive ports with the same access VLAN into a single interface-range task', () => {
    const project = {
      devices: [{
        id: 'switch-1',
        state: {
          ports: Object.fromEntries([20, 21, 22, 23, 24].map((port) => [
            `fa0/${port}`,
            { id: `fa0/${port}`, mode: 'access', vlan: 30 },
          ])),
        },
      }],
      topology: {
        devices: [{ id: 'switch-1', type: 'switchL2' }],
        connections: [],
      },
    } as unknown as ProjectData;

    const candidates = getExamWizardCandidates(project, 'en').filter((candidate) =>
      candidate.checkParams?.commandPattern?.includes('interface range') ||
      candidate.checkParams?.commandPattern === 'switchport access vlan 30'
    );

    expect(candidates.map((candidate) => candidate.checkParams?.commandPattern)).toEqual([
      'interface range fa0/20 - 24|interface range FastEthernet0/20 - 24',
      'switchport access vlan 30',
    ]);
  });

  it('creates DHCP pool and enabled-service candidates, skipping disabled services', () => {
    expect(has(c => c.checkParams?.configKey === 'dhcpPools.LAN-POOL.network' && c.checkParams?.configValue === '192.168.10.0')).toBe(true);
    expect(has(c => c.checkParams?.configKey === 'services.dns.enabled' && c.checkParams?.configValue === true)).toBe(true);
    expect(has(c => c.checkParams?.configKey === 'services.dns.records')).toBe(true);
    expect(has(c => String(c.checkParams?.configKey || '').startsWith('services.http'))).toBe(false);
  });

  it('creates security candidates for secret, users, line passwords, encryption, ssh and vty', () => {
    expect(has(c => patternOf(c) === 'enable secret cisco123')).toBe(true);
    expect(has(c => patternOf(c) === 'username netadmin')).toBe(true);
    expect(has(c => patternOf(c) === 'line con 0')).toBe(true);
    expect(has(c => patternOf(c) === 'line vty')).toBe(true);
    expect(has(c => patternOf(c) === 'service password-encryption')).toBe(true);
    expect(has(c => patternOf(c) === 'transport input ssh')).toBe(true);
    expect(has(c => patternOf(c) === 'transport input telnet')).toBe(false);
  });

  it('creates routing candidates for static routes, ip routing and rip/ospf', () => {
    expect(has(c => patternOf(c) === 'ip route 172.16.0.0')).toBe(true);
    expect(has(c => patternOf(c) === 'ip route 10.10.0.0')).toBe(true);
    expect(has(c => patternOf(c) === 'ip routing')).toBe(true);
    expect(has(c => patternOf(c) === 'router ospf')).toBe(true);
    expect(has(c => patternOf(c) === 'router rip')).toBe(true);
  });

  it('turns runningConfig lines into command candidates and skips noise lines', () => {
    expect(has(c => patternOf(c) === 'banner motd Welcome')).toBe(true);
    expect(has(c => patternOf(c) === 'ip domain-name lab.local')).toBe(true);
    const swRunningConfigCmds = candidates.filter(c => c.deviceId === 'sw-1' && c.category === 'command').map(patternOf);
    expect(swRunningConfigCmds).not.toContain('!');
    expect(swRunningConfigCmds).not.toContain('end');
    expect(swRunningConfigCmds).not.toContain('exit');
  });

  it('creates connection candidates only for cables that are not yet active', () => {
    const connectionCandidates = candidates.filter(c => c.checkType === 'connection');
    expect(connectionCandidates).toHaveLength(1);
    expect(connectionCandidates[0].checkParams?.sourceDevice).toBe('sw-1');
    expect(connectionCandidates[0].checkParams?.targetDevice).toBe('r-1');
    expect(connectionCandidates[0].checkParams?.cableType).toBe('crossover');
  });

  it('extracts CLI commands from notes as note-cmd candidates', () => {
    const noteCmds = candidates.filter(c => c.deviceId === 'note-cmd');
    expect(noteCmds.length).toBeGreaterThan(0);
    expect(noteCmds.some(c => patternOf(c) === 'hostname PC-LAB')).toBe(true);
  });

  it('injects targetDeviceId into command/config checkParams except for note-cmd', () => {
    const cmd = candidates.find(c => c.deviceId === 'sw-1' && c.checkType === 'command');
    expect(cmd?.checkParams?.targetDeviceId).toBe('sw-1');
    const cfg = candidates.find(c => c.deviceId === 'sw-1' && c.checkType === 'config');
    expect(cfg?.checkParams?.targetDeviceId).toBe('sw-1');
    const note = candidates.find(c => c.deviceId === 'note-cmd');
    expect(note?.checkParams?.targetDeviceId).toBeUndefined();
  });

  it('honours pc ipConfigMode dhcp while still exposing the mode task', () => {
    const modeTask = candidates.find(c => c.deviceId === 'pc-1' && c.checkParams?.configKey === 'pc.pc-1.ipConfigMode');
    expect(modeTask?.checkParams?.configValue).toBe('dhcp');
    const ipTask = candidates.find(c => c.deviceId === 'pc-1' && c.checkParams?.configKey === 'pc.pc-1.ip');
    expect(ipTask?.checkParams?.configValue).toBe('192.168.10.50');
  });

  it('returns an empty list for an empty project', () => {
    expect(getExamWizardCandidates({} as ProjectData, 'en')).toEqual([]);
    expect(getExamWizardCandidates({ topology: { devices: [], connections: [] } } as unknown as ProjectData, 'tr')).toEqual([]);
  });
});

describe('getConsoleOnlyPcIds', () => {
  it('returns only PCs whose every link is a console cable', () => {
    const link = (sourceDeviceId: string, cableType: string) => ({ sourceDeviceId, targetDeviceId: 'sw', cableType });
    const project = {
      topology: {
        devices: [
          { id: 'console', type: 'pc' },
          { id: 'mixed', type: 'pc' },
          { id: 'wifi', type: 'pc', wifi: { enabled: true } },
          { id: 'unlinked', type: 'pc' },
          { id: 'sw', type: 'switchL2' },
        ],
        connections: [
          link('console', 'console'),
          link('mixed', 'console'),
          link('mixed', 'straight'),
          link('wifi', 'console'),
        ],
      },
    } as unknown as ProjectData;

    expect([...getConsoleOnlyPcIds(project)]).toEqual(['console']);
  });
});

describe('buildExamFromSelection', () => {
  const all = getExamWizardCandidates(richProjectData, 'en');

  it('creates tasks only for the selected candidate ids', () => {
    const selectedIds = all.filter(c => c.deviceId === 'r-1').map(c => c.id);
    const exam = buildExamFromSelection(richProjectData, selectedIds, all, 'en');
    expect(exam.tasks).toHaveLength(selectedIds.length);
    expect(exam.tasks.every(t => selectedIds.includes(t.id))).toBe(true);
    expect(exam.tasks.every(t => t.completed === false && t.completedAt === undefined)).toBe(true);
  });

  it('produces an empty exam for an empty selection', () => {
    const exam = buildExamFromSelection(richProjectData, [], all, 'en');
    expect(exam.tasks).toEqual([]);
    expect(exam.isExam).toBe(true);
    expect(exam.durationMinutes).toBe(30);
  });

  it('weights high-priority routing/security tasks above simple hostname tasks', () => {
    const routeTask = all.find(c => pattern(c) === 'ip route 172.16.0.0')!;
    const hostnameTask = all.find(c => c.deviceId === 'sw-1' && c.category === 'hostname')!;
    const exam = buildExamFromSelection(richProjectData, [routeTask.id, hostnameTask.id], all, 'en');
    const route = exam.tasks.find(t => t.id === routeTask.id)!;
    const host = exam.tasks.find(t => t.id === hostnameTask.id)!;
    expect(route.weight).toBeGreaterThan(host.weight);
    expect(exam.tasks.reduce((s, t) => s + t.weight, 0)).toBe(100);
  });

  it('strips device configurations from the stored exam data', () => {
    const exam = buildExamFromSelection(richProjectData, all.slice(0, 3).map(c => c.id), all, 'en');
    const data = exam.data as unknown as ProjectData;
    const topoDevice = data.topology?.devices?.find(d => d.id === 'pc-1') as Record<string, unknown> | undefined;
    expect(topoDevice).toBeDefined();
    expect(topoDevice).not.toHaveProperty('ip');
    expect(topoDevice).not.toHaveProperty('subnet');
    expect(topoDevice).not.toHaveProperty('gateway');
    expect(topoDevice).not.toHaveProperty('ipConfigMode');
    expect(topoDevice).not.toHaveProperty('services');
    const stateDevice = data.devices?.find(d => d.id === 'sw-1') as Record<string, unknown> | undefined;
    expect(stateDevice).toBeDefined();
    expect(stateDevice).not.toHaveProperty('state');
    expect(stateDevice).not.toHaveProperty('ip');
    expect(data.tasks).toBeUndefined();
    expect(data.steps).toBeUndefined();
    expect(data.deviceOutputs).toEqual([]);
  });

  it('does not mutate the source project data', () => {
    const before = JSON.stringify(richProjectData);
    buildExamFromSelection(richProjectData, all.slice(0, 2).map(c => c.id), all, 'tr');
    expect(JSON.stringify(richProjectData)).toBe(before);
  });

  it('localises the exam metadata for tr and en', () => {
    const trExam = buildExamFromSelection(richProjectData, [all[0].id], all, 'tr');
    expect(trExam.tag).toBe('SİHIRBAZ SINAVI');
    expect(trExam.title).toBe('JSON Projesi Sınavı');
    const enExam = buildExamFromSelection(richProjectData, [all[0].id], all, 'en');
    expect(enExam.tag).toBe('WIZARD EXAM');
    expect(enExam.title).toBe('JSON Project Exam');
  });
});

function pattern(c: { checkParams?: { commandPattern?: string } }): string {
  return c.checkParams?.commandPattern || '';
}
