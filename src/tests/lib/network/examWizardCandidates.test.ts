import { describe, it, expect } from 'vitest';
import { getExamWizardCandidates } from '@/lib/network/examWizardCandidates';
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
});
