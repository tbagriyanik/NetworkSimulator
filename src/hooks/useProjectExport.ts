import { useCallback } from 'react';
import { safeStringify } from '@/lib/network/serialization';
import { CanvasDevice, CanvasConnection, CanvasNote, DeviceType } from '@/components/network/NetworkTopology/types/networkTopology.types';
import { SwitchState, CableInfo } from '@/lib/network/types';
import { TerminalOutput } from '@/components/network/Terminal';
import { PCOutputLine } from '@/types/pageTypes';
import { terminalOutputToOutputLines } from '@/components/network/pc-panel/PCPanel.types';
import type { ExamProject } from '@/lib/network/examMode';
import type { HistoryEntry } from '@/hooks/useHistory';
import { encodeHistoryForFile } from '@/lib/network/historySerialization';

interface UseProjectExportProps {
  deviceStates: Map<string, SwitchState>;
  deviceOutputs: Map<string, TerminalOutput[]>;
  pcOutputs: Map<string, PCOutputLine[]>;
  pcHistories: Map<string, string[]>;
  topologyDevices: CanvasDevice[];
  topologyConnections: CanvasConnection[];
  topologyNotes: CanvasNote[];
  cableInfo: CableInfo;
  activeDeviceId: string;
  activeDeviceType: DeviceType;
  historyItems: HistoryEntry[];
  historyIndex: number;
  activeExam: ExamProject | null;
  language: string;
  projectName: string;
  setProjectName: (name: string) => void;
  setHasUnsavedChanges: (val: boolean) => void;
  setLastSaveTime: (time: string) => void;
  toast: (props: object) => { id: string };
  addProjectRecord: (name: string) => void;
  t: Record<string, string>;
}

export function useProjectExport({
  deviceStates,
  deviceOutputs,
  pcOutputs,
  pcHistories,
  topologyDevices,
  topologyConnections,
  topologyNotes,
  cableInfo,
  activeDeviceId,
  activeDeviceType,
  historyItems,
  historyIndex,
  activeExam,
  language: _language,
  projectName,
  setProjectName,
  setHasUnsavedChanges,
  setLastSaveTime,
  toast,
  addProjectRecord,
  t
}: UseProjectExportProps) {

  const getFullProjectData = useCallback(() => {
    const excludedDeviceIds = new Set(
      topologyDevices.filter(d => d.type === 'pc' || d.type === 'iot' || d.type === 'mobile' || d.type === 'printer' || d.type === 'hub' || d.type === 'cloud').map(d => d.id)
    );
    const iotDeviceIds = new Set(topologyDevices.filter(d => d.type === 'iot').map(d => d.id));
    const topologyDeviceIds = new Set(topologyDevices.map(d => d.id));
    const adjustedDeviceOutputs = new Map(deviceOutputs);
    const adjustedPcOutputs = new Map(pcOutputs);
    iotDeviceIds.forEach(iotId => {
      const iotOutput = deviceOutputs.get(iotId);
      if (iotOutput) {
        const filteredOutput = terminalOutputToOutputLines(iotOutput);
        adjustedPcOutputs.set(iotId, filteredOutput);
        adjustedDeviceOutputs.delete(iotId);
      }
    });

    const syncedDeviceStates = new Map(deviceStates);

    // Serialize history as compact deltas (excluding PC/IoT switch states and large derived fields)
    const serializedHistory = encodeHistoryForFile(historyItems, historyIndex, excludedDeviceIds, topologyDeviceIds);

    topologyDevices.forEach(device => {
      const state = syncedDeviceStates.get(device.id);
      if (state) {
        if (device.macAddress && state.macAddress !== device.macAddress) {
          syncedDeviceStates.set(device.id, { ...state, macAddress: device.macAddress });
        }
        const updatedPorts = { ...state.ports };
        let portsChanged = false;
        device.ports.forEach(topoPort => {
          const statePort = updatedPorts[topoPort.id];
          if (statePort) {
            if (topoPort.macAddress && statePort.macAddress !== topoPort.macAddress) {
              updatedPorts[topoPort.id] = { ...statePort, macAddress: topoPort.macAddress };
              portsChanged = true;
            }
          }
        });
        if (portsChanged) {
          syncedDeviceStates.set(device.id, { ...state, ports: updatedPorts });
        }
      }
    });

    return {
      version: '1.1',
      timestamp: new Date().toISOString(),
      devices: Array.from(syncedDeviceStates.entries())
        .filter(([id]) => !excludedDeviceIds.has(id) && topologyDeviceIds.has(id))
        .map(([id, state]) => ({
          id,
          state: { ...state, commandHistory: state.commandHistory.slice(-50) }
        })),
      deviceOutputs: Array.from(adjustedDeviceOutputs.entries())
        .filter(([id]) => id && id.trim() !== '' && topologyDeviceIds.has(id))
        .map(([id, outputs]) => ({ id, outputs: outputs.slice(-100) })),
      pcOutputs: Array.from(adjustedPcOutputs.entries())
        .filter(([id]) => id && id.trim() !== '' && topologyDeviceIds.has(id))
        .map(([id, outputs]) => ({ id, outputs: outputs.slice(-100) })),
      pcHistories: Array.from(pcHistories.entries())
        .filter(([id]) => id && id.trim() !== '')
        .map(([id, history]) => ({ id, history: history.slice(-50) })),
      topology: {
        devices: topologyDevices
          .filter(d => d.id && d.id.trim() !== '')
          .map(d => {
            if (d.type === 'pc') {
              const normalizedPorts = d.ports.map(port => ({
                port,
                id: port.id.toLowerCase().trim(),
              }));
              const pcPorts = [
                normalizedPorts.find(({ id }) => id === 'eth0'),
                normalizedPorts.find(({ id }) => id === 'console' || id.startsWith('com')),
                normalizedPorts.find(({ id }) => id === 'wlan0'),
              ].filter((entry): entry is (typeof normalizedPorts)[number] => entry !== undefined);
              return {
                ...d,
                ports: pcPorts.map(({ port }) => port),
              };
            }
            if (d.type === 'iot' || d.type === 'mobile' || d.type === 'printer') {
              return {
                ...d,
                ports: d.ports.filter(p => p.id === 'eth0' || p.id === 'wlan0'),
              };
            }
            return d;
          }),

        connections: topologyConnections,
        notes: topologyNotes
      },
      cableInfo: topologyDevices.length > 0 && topologyConnections.length > 0 ? cableInfo : { connected: false, cableType: 'straight', sourceDevice: 'pc', targetDevice: 'switchL2' },
      activeDeviceId: topologyDevices.find(d => d.id === activeDeviceId)?.id || '',
      activeDeviceType,
      history: serializedHistory,
      ...(activeExam ? {
        examData: {
          id: activeExam.id,
          title: activeExam.title,
          tasks: activeExam.tasks,
          durationMinutes: activeExam.durationMinutes,
          difficulty: activeExam.difficulty,
          isCustom: activeExam.isCustom
        }
      } : {})
    };
  }, [activeExam, deviceStates, deviceOutputs, pcOutputs, pcHistories, topologyDevices, topologyConnections, topologyNotes, cableInfo, activeDeviceId, activeDeviceType, historyItems, historyIndex]);

  const handleSaveProjectInternal = useCallback(() => {
    const projectData = getFullProjectData();
    // In handleSaveProjectInternal, the original code did a bit more trimming, but getFullProjectData does the same now.

    const blob = new Blob([safeStringify(projectData)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const baseProjectName = projectName
      .replace(/\.json$/i, '')
      .replace(/-\d{4}-\d{2}-\d{2}$/i, '');
    const sanitizedName = baseProjectName.replace(/[^a-zA-Z0-9\s_-]/g, '').trim().replace(/\s+/g, '-').substring(0, 60) || 'network-project';
    const savedFileName = `${sanitizedName}-${new Date().toISOString().slice(0, 10)}.json`;
    a.download = savedFileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setProjectName(savedFileName);
    setHasUnsavedChanges(false);
    setLastSaveTime(new Date().toLocaleTimeString());
    toast({
      title: t.projectSaved,
      description: t.jsonDownloaded,
    });
  }, [getFullProjectData, projectName, setProjectName, setHasUnsavedChanges, setLastSaveTime, toast, t]);

  function handleSaveProject() {
    handleSaveProjectInternal();
    addProjectRecord(projectName);
  }

  return {
    getFullProjectData,
    handleSaveProjectInternal,
    handleSaveProject
  };
}


