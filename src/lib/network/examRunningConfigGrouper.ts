export interface RunningConfigCommandEntry {
  kind: 'command';
  command: string;
}

export interface RunningConfigRangeEntry {
  kind: 'range';
  /** Short range spec accepted by `interface range`, e.g. "fa0/1-8". */
  spec: string;
  /** Long-form spec, e.g. "fastethernet0/1-8". */
  longSpec: string;
  /** First/last interface names as written in the config. */
  firstInterface: string;
  lastInterface: string;
  /** Sub-commands shared by every port in the range (emitted once). */
  commands: string[];
}

export type RunningConfigExamEntry = RunningConfigCommandEntry | RunningConfigRangeEntry;

interface InterfaceRef {
  family: 'fa' | 'gi';
  longPrefix: string;
  module: string;
  index: number;
}

const RANGEABLE_INTERFACE = /^(fastethernet|gigabitethernet|gigabit|fa|gig|gi)(\d+(?:\/\d+)*)\/(\d+)$/i;

function parseInterfaceRef(name: string): InterfaceRef | null {
  const match = name.trim().match(RANGEABLE_INTERFACE);
  if (!match) return null;
  const prefix = match[1].toLowerCase();
  const family = prefix.startsWith('f') ? 'fa' : 'gi';
  const index = parseInt(match[3], 10);
  if (Number.isNaN(index)) return null;
  return {
    family,
    longPrefix: family === 'fa' ? 'fastethernet' : 'gigabitethernet',
    module: match[2],
    index,
  };
}

const signature = (body: string[]) => body.map((l) => l.trim().replace(/\s+/g, ' ').toLowerCase()).join('\n');

type Segment =
  | { kind: 'command'; command: string }
  | { kind: 'interface'; name: string; body: string[] };

/**
 * Parses running-config lines into exam entries. Consecutive interface
 * blocks with an identical set of sub-commands and contiguous port numbers
 * are collapsed into a single `interface range` entry so the wizard/exam
 * does not repeat the same per-port tasks.
 */
export function groupRunningConfigCommands(lines: string[]): RunningConfigExamEntry[] {
  const segments: Segment[] = [];
  let current: Extract<Segment, { kind: 'interface' }> | null = null;

  for (const raw of lines) {
    const command = (raw || '').trim();
    if (!command || command === '!' || command === 'end' || command === 'exit' || command.startsWith('!')) continue;

    const ifaceMatch = command.match(/^interface\s+(\S+)$/i);
    if (ifaceMatch) {
      current = { kind: 'interface', name: ifaceMatch[1], body: [] };
      segments.push(current);
    } else if (current) {
      current.body.push(command);
    } else {
      segments.push({ kind: 'command', command });
    }
  }

  const entries: RunningConfigExamEntry[] = [];
  let i = 0;
  while (i < segments.length) {
    const seg = segments[i];
    if (seg.kind === 'command') {
      entries.push({ kind: 'command', command: seg.command });
      i++;
      continue;
    }

    const firstRef = parseInterfaceRef(seg.name);
    const bodySig = signature(seg.body);
    let end = i + 1;
    let lastRef = firstRef;
    let lastName = seg.name;

    if (firstRef && seg.body.length > 0) {
      while (end < segments.length) {
        const next = segments[end];
        if (next.kind !== 'interface') break;
        const ref = parseInterfaceRef(next.name);
        if (!ref || !lastRef) break;
        if (ref.family !== firstRef.family || ref.module !== firstRef.module) break;
        if (ref.index !== lastRef.index + 1) break;
        if (signature(next.body) !== bodySig) break;
        lastRef = ref;
        lastName = next.name;
        end++;
      }
    }

    if (firstRef && lastRef && end - i >= 2) {
      entries.push({
        kind: 'range',
        spec: `${firstRef.family}${firstRef.module}/${firstRef.index}-${lastRef.index}`,
        longSpec: `${firstRef.longPrefix}${firstRef.module}/${firstRef.index}-${lastRef.index}`,
        firstInterface: seg.name,
        lastInterface: lastName,
        commands: seg.body,
      });
      i = end;
    } else {
      entries.push({ kind: 'command', command: `interface ${seg.name}` });
      seg.body.forEach((bodyCommand) => entries.push({ kind: 'command', command: bodyCommand }));
      i++;
    }
  }

  return entries;
}
