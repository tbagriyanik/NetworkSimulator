// Firewall ve interface komutlari
import type { CommandPattern } from './commandPatterns.types';
import { interfaceFirewallPatterns } from './interfaceFirewallPatterns';
import { interfacePortPatterns } from './interfacePortPatterns';
import { interfaceBasePatterns } from './interfaceBasePatterns';
import { interfaceServicesPatterns } from './interfaceServicesPatterns';

// Object.assign preserves the existing last-table-wins precedence without
// making esbuild emit a duplicate-object-key warning for overlapping command
// names shared by device-specific pattern tables.
export const interfacePatterns: Record<string, CommandPattern> = Object.assign(
  {},
  interfaceFirewallPatterns,
  interfaceServicesPatterns,
  interfacePortPatterns,
  interfaceBasePatterns,
);
