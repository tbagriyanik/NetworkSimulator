import type { ProjectData } from './examTypes';
import { decryptType7Password } from './crypto';
import { normalizePortId } from './portUtils';

function decodeType7PasswordCommand(command: string): string {
  return command.replace(
    /\b((?:enable\s+)?password)\s+7\s+([0-9a-fA-F]{2,})$/i,
    (match, prefix: string, encrypted: string) => {
      if (encrypted.length % 2 !== 0) return match;
      const decrypted = decryptType7Password(encrypted);
      return decrypted ? `${prefix} ${decrypted}` : match;
    }
  );
}

export function examRunningConfigCommands(runningConfig: unknown[], project: ProjectData, deviceId: string): string[] {
  const connections = project.topology?.connections ?? [];
  const connectedPorts = new Set(connections.flatMap((connection) => {
    const ports: string[] = [];
    if (connection.sourceDeviceId === deviceId) ports.push(connection.sourcePort);
    if (connection.targetDeviceId === deviceId) ports.push(connection.targetPort);
    return ports.map((port) => normalizePortId(port) || port.toLowerCase());
  }));
  const commands: string[] = [];
  let disconnectedHeader: string | undefined;
  let inDisconnectedInterface = false;
  let lineHeader: string | undefined;
  let inLine = false;

  for (const raw of runningConfig) {
    if (typeof raw !== 'string') continue;
    const command = raw.trim();
    if (!command) continue;

    const interfaceMatch = command.match(/^interface\s+(\S+)$/i);
    if (interfaceMatch) {
      inLine = false;
      lineHeader = undefined;
      const port = normalizePortId(interfaceMatch[1]);
      inDisconnectedInterface = !!port && /^(?:fa|gi|s)\d+\/\d+(?:\/\d+)?$/.test(port) && !connectedPorts.has(port);
      disconnectedHeader = inDisconnectedInterface ? command : undefined;
      if (!inDisconnectedInterface) commands.push(command);
      continue;
    }

    if (command.startsWith('!') || /^(?:end|exit)$/i.test(command)) {
      inDisconnectedInterface = false;
      disconnectedHeader = undefined;
      inLine = false;
      lineHeader = undefined;
      continue;
    }
    if (/^line\s+\S+\s+\d+(?:\s+\d+)?$/i.test(command)) {
      inDisconnectedInterface = false;
      disconnectedHeader = undefined;
      inLine = /^line\s+(?:con(?:sole)?|vty)\b/i.test(command);
      lineHeader = inLine ? command : undefined;
      if (!inLine) commands.push(command);
      continue;
    }
    if (inLine && /^exec-timeout\s+0*10(?:\s+0+)?$/i.test(command)) continue;
    if (lineHeader) {
      commands.push(lineHeader);
      lineHeader = undefined;
    }
    if (inDisconnectedInterface && /^(?:switchport\s+mode\s+dynamic\s+auto|no\s+shutdown)$/i.test(command)) continue;
    if (disconnectedHeader) {
      commands.push(disconnectedHeader);
      disconnectedHeader = undefined;
    }
    if (!inLine && !inDisconnectedInterface && /^(?:version 15\.0|no service pad|service timestamps (?:debug|log) datetime msec|spanning-tree mode pvst)$/i.test(command)) continue;
    commands.push(decodeType7PasswordCommand(command));
  }
  return commands;
}
