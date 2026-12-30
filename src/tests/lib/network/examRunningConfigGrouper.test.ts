import { describe, it, expect } from 'vitest';
import { groupRunningConfigCommands } from '@/lib/network/examRunningConfigGrouper';

const block = (n: number) => [
  `interface FastEthernet0/${n}`,
  ' switchport mode access',
  ' switchport access vlan 14',
  ' no shutdown',
];

describe('groupRunningConfigCommands', () => {
  it('collapses contiguous identical ports into a range entry', () => {
    const lines = ['hostname SW1', ...[1, 2, 3, 4].flatMap(block), '!', 'end'];
    const entries = groupRunningConfigCommands(lines);
    expect(entries).toEqual([
      { kind: 'command', command: 'hostname SW1' },
      {
        kind: 'range',
        spec: 'fa0/1-4',
        longSpec: 'fastethernet0/1-4',
        firstInterface: 'FastEthernet0/1',
        lastInterface: 'FastEthernet0/4',
        commands: ['switchport mode access', 'switchport access vlan 14', 'no shutdown'],
      },
    ]);
  });

  it('keeps non-contiguous or differing ports as single commands', () => {
    const lines = [
      'interface FastEthernet0/1', ' switchport mode access', ' no shutdown',
      'interface FastEthernet0/3', ' switchport mode access', ' no shutdown',
      'interface GigabitEthernet0/1', ' switchport mode trunk', ' no shutdown',
      'interface GigabitEthernet0/2', ' switchport mode trunk', ' no shutdown',
    ];
    const entries = groupRunningConfigCommands(lines);
    const ranges = entries.filter(e => e.kind === 'range');
    expect(ranges).toHaveLength(1);
    expect(ranges[0]).toMatchObject({ spec: 'gi0/1-2' });
    // fa0/1 and fa0/3 are not contiguous -> singles
    expect(entries.filter(e => e.kind === 'command' && e.command === 'interface FastEthernet0/1')).toHaveLength(1);
    expect(entries.filter(e => e.kind === 'command' && e.command === 'interface FastEthernet0/3')).toHaveLength(1);
  });
});
