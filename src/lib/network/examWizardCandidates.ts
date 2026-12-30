import { ProjectData, ProjectDevice, DeviceState, DevicePort, ExamTask } from './examTypes';
import { extractCliCommandsFromNotes, extractPcConfigsFromNotes, extractConnectionsFromNotes } from './examNoteExtractors';
import { examRunningConfigCommands } from './examRunningConfig';
import { groupRunningConfigCommands } from './examRunningConfigGrouper';
import { normalizePortId } from './portUtils';
import { getDhcpServicePoolFieldTasks, getCliDhcpPoolFields } from './examDhcpPoolFields';

type ServiceValue = Record<string, unknown>;

export type WizardDeviceGroup = 'pc' | 'switch' | 'router';

export interface ExamWizardCandidate {
  id: string;
  deviceId: string;
  deviceType: WizardDeviceGroup;
  deviceLabel: string;
  category: 'hostname' | 'ip' | 'connection' | 'vlan' | 'interface' | 'wifi' | 'dhcp' | 'service' | 'security' | 'routing' | 'static-route' | 'port' | 'command';
  title: { tr: string; en: string };
  description: { tr: string; en: string };
  checkType: ExamTask['checkType'];
  checkParams: ExamTask['checkParams'];
  weight: number;
}

function deviceGroup(type: string): WizardDeviceGroup | null {
  if (type === 'pc') return 'pc';
  if (type === 'switchL2' || type === 'switchL3') return 'switch';
  if (type === 'router') return 'router';
  return null;
}

const groupOrder: Record<WizardDeviceGroup, number> = { pc: 0, switch: 1, router: 2 };

function defaultDeviceLabel(
  group: WizardDeviceGroup,
  counters: Map<WizardDeviceGroup, number>,
  device: ProjectDevice | undefined,
  fallbackId: string
): string {
  if (group === 'pc') return device?.name || fallbackId;
  const prefix = group === 'switch' ? 'Switch' : 'Router';
  const next = (counters.get(group) ?? 0) + 1;
  counters.set(group, next);
  return `${prefix}${next}`;
}

/**
 * Default device names (e.g. `Switch`, `Switch1`, `Router2`, `L3-Switch`)
 * are not meaningful configuration targets, so a hostname step is not
 * offered for them. Only renamed devices (e.g. `SWPendik`) get one.
 */
function isDefaultHostname(hostname: string): boolean {
  if (hostname === 'Switch' || hostname === 'Router' || hostname === 'L3-Switch') return true;
  return /^(Switch|Router|L3-Switch)\d+$/i.test(hostname);
}

const seenCandidateKeys = new Set<string>();

function addCandidate(
  candidates: ExamWizardCandidate[],
  deviceId: string,
  deviceType: WizardDeviceGroup,
  deviceLabel: string,
  category: ExamWizardCandidate['category'],
  title: { tr: string; en: string },
  description: { tr: string; en: string },
  type: ExamTask['checkType'],
  params: ExamTask['checkParams'],
  weight = 1
) {
  const taskParams: ExamTask['checkParams'] = (type === 'command' || type === 'config') && deviceId !== 'note-cmd'
    ? { ...params, targetDeviceId: params?.targetDeviceId || deviceId }
    : params;
  // Identical check parameters produce the same graded task; keep only the
  // first occurrence so per-port repeats (e.g. `switchport access vlan 14`
  // on eight ports) do not flood the wizard.
  const dedupeKey = `${deviceId}|${type}|${JSON.stringify(taskParams)}`;
  if (seenCandidateKeys.has(dedupeKey)) return;
  seenCandidateKeys.add(dedupeKey);

  candidates.push({
    id: `wizard-${deviceId}-${category}-${candidates.filter((c) => c.deviceId === deviceId && c.category === category).length}`,
    deviceId,
    deviceType,
    deviceLabel,
    category,
    title,
    description,
    checkType: type,
    checkParams: taskParams,
    weight,
  });
}

/**
 * IDs of PCs whose only links are console cables. They are management
 * terminals, so their IP tasks should not be preselected.
 */
export function getConsoleOnlyPcIds(projectData: ProjectData): Set<string> {
  const connections: Array<{ sourceDeviceId: string; targetDeviceId: string; cableType?: string }> =
    projectData.topology?.connections ?? [];
  const devices: Array<ProjectDevice & { wifi?: { enabled?: boolean } }> = projectData.topology?.devices ?? [];
  return new Set(
    devices
      .filter((device) => {
        if (device.type !== 'pc' || device.wifi?.enabled) return false;
        const links = connections.filter((c) => c.sourceDeviceId === device.id || c.targetDeviceId === device.id);
        return links.length > 0 && links.every((c) => c.cableType === 'console');
      })
      .map((device) => device.id)
  );
}

/**
 * Returns every independently gradable exam item found in a project JSON,
 * grouped per device and ordered: PCs first, then switches, then routers.
 * The caller decides which candidates to include in the exam.
 */
export function getExamWizardCandidates(projectData: ProjectData, _language: 'tr' | 'en'): ExamWizardCandidate[] {
  const candidates: ExamWizardCandidate[] = [];
  seenCandidateKeys.clear();

  const topologyDevices = Array.isArray(projectData.topology?.devices) ? projectData.topology.devices : [];
  const stateDevices = Array.isArray(projectData.devices) ? projectData.devices : [];

  const topoById = new Map<string, ProjectDevice>();
  topologyDevices.forEach((d: ProjectDevice) => topoById.set(d.id, d));

  const stateById = new Map<string, ProjectDevice>();
  stateDevices.forEach((d: ProjectDevice) => stateById.set(d.id, d));

  // Ordered device list: PCs → switches → routers
  const orderedDevices = [...topologyDevices]
    .map((d: ProjectDevice) => ({ device: d, group: deviceGroup(d.type) }))
    .filter((entry): entry is { device: ProjectDevice; group: WizardDeviceGroup } => entry.group !== null)
    .sort((a, b) => groupOrder[a.group] - groupOrder[b.group] || a.device.id.localeCompare(b.device.id));

  // --- Connections (physical cabling tasks) ---
  const connectionBySource = new Map<string, Array<{ sourceDeviceId: string; sourcePort: string; targetDeviceId: string; targetPort: string; cableType: string }>>();
  const addConnection = (conn: { sourceDeviceId: string; sourcePort: string; targetDeviceId: string; targetPort: string; cableType: string }) => {
    const list = connectionBySource.get(conn.sourceDeviceId) ?? [];
    list.push(conn);
    connectionBySource.set(conn.sourceDeviceId, list);
  };
  (projectData.topology?.connections ?? [])
    .filter((conn: { active?: boolean }) => !conn.active)
    .forEach((conn: { sourceDeviceId: string; sourcePort: string; targetDeviceId: string; targetPort: string; cableType: string; active?: boolean }) =>
      addConnection({
        sourceDeviceId: conn.sourceDeviceId,
        sourcePort: conn.sourcePort,
        targetDeviceId: conn.targetDeviceId,
        targetPort: conn.targetPort,
        cableType: conn.cableType,
      })
    );
  extractConnectionsFromNotes(projectData.topology?.notes ?? []).forEach((conn) => {
    addConnection({
      sourceDeviceId: conn.sourceDevice,
      sourcePort: conn.sourcePort || '',
      targetDeviceId: conn.targetDevice,
      targetPort: conn.targetPort || '',
      cableType: 'straight',
    });
  });

  const labelCounters = new Map<WizardDeviceGroup, number>();

  orderedDevices.forEach(({ device: d }) => {
    const deviceId = d.id;
    const state = stateById.get(deviceId);
    const devState: DeviceState | undefined = state?.state;
    const group = deviceGroup(d.type) as WizardDeviceGroup;
    const label = defaultDeviceLabel(group, labelCounters, d, deviceId);

    // 1. Hostname
    if (devState?.hostname && !isDefaultHostname(devState.hostname)) {
      addCandidate(candidates, deviceId, group, label, 'hostname',
        { tr: `${deviceId} Hostname Ayarı`, en: `${deviceId} Hostname Config` },
        { tr: `${deviceId} cihazının ismini "${devState.hostname}" olarak ayarlayın.`, en: `Set hostname of ${deviceId} to "${devState.hostname}".` },
        'command', { commandPattern: `hostname ${devState.hostname}` });
    }

    // 2. PC IP configuration
    if (group === 'pc') {
      const ipConfigMode = (d as ProjectDevice & { ipConfigMode?: string }).ipConfigMode || 'static';
      addCandidate(candidates, deviceId, group, label, 'ip',
        { tr: `${label} IP Alma Modu`, en: `${label} IP Mode` },
        { tr: `${label} için ${ipConfigMode === 'dhcp' ? 'DHCP ile otomatik' : 'statik'} IP modunu seçin.`, en: `Select ${ipConfigMode === 'dhcp' ? 'DHCP automatic' : 'static'} IP mode for ${label}.` },
        'config', { configKey: `pc.${deviceId}.ipConfigMode`, configValue: ipConfigMode });

      if (d.ip && d.ip !== '') {
        addCandidate(candidates, deviceId, group, label, 'ip',
          { tr: `${label} IP Yapılandırması`, en: `${label} IP Configuration` },
          {
            tr: `${label} cihazına IP ${d.ip}${d.subnet ? ', Subnet ' + d.subnet : ''}${d.gateway ? ', Gateway ' + d.gateway : ''} atayın.`,
            en: `Assign IP ${d.ip}${d.subnet ? ', Subnet ' + d.subnet : ''}${d.gateway ? ', Gateway ' + d.gateway : ''} to ${label}.`
          },
          'config', { configKey: `pc.${deviceId}.ip`, configValue: d.ip, subnetMask: d.subnet });
      }

      extractPcConfigsFromNotes(projectData.topology?.notes ?? []).forEach((pcConfig) => {
        if (pcConfig.deviceId !== deviceId) return;
        if (topoById.get(deviceId)?.ip && topoById.get(deviceId)?.ip !== '') return;
        addCandidate(candidates, deviceId, group, label, 'ip',
          { tr: `${deviceId.toUpperCase()} IP Yapılandırması`, en: `${deviceId.toUpperCase()} IP Configuration` },
          {
            tr: `${deviceId.toUpperCase()} cihazına IP ${pcConfig.ip}${pcConfig.subnet ? ', Subnet ' + pcConfig.subnet : ''}${pcConfig.gateway ? ', Gateway ' + pcConfig.gateway : ''}${pcConfig.dns ? ', DNS ' + pcConfig.dns : ''} atayın.`,
            en: `Assign IP ${pcConfig.ip}${pcConfig.subnet ? ', Subnet ' + pcConfig.subnet : ''}${pcConfig.gateway ? ', Gateway ' + pcConfig.gateway : ''}${pcConfig.dns ? ', DNS ' + pcConfig.dns : ''} to ${deviceId.toUpperCase()}.`
          },
          'config', { configKey: `pc.${deviceId}.ip`, configValue: pcConfig.ip, subnetMask: pcConfig.subnet });
      });
    }

    // 3. VLANs (switch / router state)
    const vlans = (devState as DeviceState & { vlans?: Record<string, { id?: number; name?: string }> })?.vlans;
    if (vlans) {
      Object.entries(vlans).forEach(([id, vlan]) => {
        const vlanId = Number(vlan.id ?? id);
        if (!Number.isInteger(vlanId) || [1002, 1003, 1004, 1005].includes(vlanId)) return;
        if (vlanId === 1 && (!vlan.name || vlan.name.toLowerCase() === 'default')) return;
        addCandidate(candidates, deviceId, group, label, 'vlan',
          { tr: `${deviceId} VLAN ${vlanId}`, en: `${deviceId} VLAN ${vlanId}` },
          { tr: `${deviceId} üzerinde VLAN ${vlanId}${vlan.name ? ` (${vlan.name})` : ''} oluşturun.`, en: `Create VLAN ${vlanId}${vlan.name ? ` (${vlan.name})` : ''} on ${deviceId}.` },
          'command', { commandPattern: `vlan ${vlanId}` });
        if (vlan.name) {
          addCandidate(candidates, deviceId, group, label, 'vlan',
            { tr: `VLAN ${vlanId} Adı`, en: `VLAN ${vlanId} Name` },
            { tr: `VLAN ${vlanId} adını "${vlan.name}" yapın.`, en: `Set VLAN ${vlanId} name to "${vlan.name}".` },
            'config', { configKey: `vlans.${vlanId}.name`, configValue: vlan.name });
        }
      });
    }

    // 4. Interface IPs, Wi-Fi, port configs (switch / router state ports)
    if (devState?.ports) {
      const accessVlanPorts = new Map<string, DevicePort[]>();
      Object.values(devState.ports).forEach((p: DevicePort) => {
        if (p.mode === 'access' && p.vlan && p.vlan !== 1 && ![1002, 1003, 1004, 1005].includes(p.vlan)) {
          const key = `switchport access vlan ${p.vlan}`;
          accessVlanPorts.set(key, [...(accessVlanPorts.get(key) ?? []), p]);
        }
      });
      const groupedAccessVlanPorts = new Set<string>();
      accessVlanPorts.forEach((ports, commandPattern) => {
        const parsed = ports
          .map((port) => ({ port, id: normalizePortId(port.id) }))
          .filter((entry): entry is { port: DevicePort; id: string } => !!entry.id)
          .map((entry) => {
            const match = entry.id.match(/^(fa|gi)(\d+(?:\/\d+)*)\/(\d+)$/);
            return match ? { ...entry, family: match[1], module: match[2], index: Number(match[3]) } : null;
          })
          .filter((entry): entry is NonNullable<typeof entry> => entry !== null)
          .sort((a, b) => a.family.localeCompare(b.family) || a.module.localeCompare(b.module) || a.index - b.index);
        const runs: typeof parsed[] = [];
        for (const entry of parsed) {
          const currentRun = runs[runs.length - 1];
          const previous = currentRun?.[currentRun.length - 1];
          if (previous && previous.family === entry.family && previous.module === entry.module && previous.index + 1 === entry.index) {
            currentRun.push(entry);
          } else {
            runs.push([entry]);
          }
        }
        runs.filter((run) => run.length >= 2).forEach((run) => {
          const first = run[0];
          const last = run[run.length - 1];
          const longPrefix = first.family === 'fa' ? 'FastEthernet' : 'GigabitEthernet';
          const startPort = `${first.family}${first.module}/${first.index}`;
          const endPort = `${last.family}${last.module}/${last.index}`;
          const rangeSpec = `${startPort} - ${last.index}`;
          const longRangeSpec = `${longPrefix}${first.module}/${first.index} - ${last.index}`;
          const description = {
            tr: `${deviceId} cihazında ${first.port.id} - ${last.port.id} portlarını VLAN ${first.port.vlan}'a atayın.`,
            en: `Assign ports ${first.port.id} - ${last.port.id} on ${deviceId} to VLAN ${first.port.vlan}.`,
          };
          addCandidate(candidates, deviceId, group, label, 'port',
            { tr: `${first.port.id} - ${last.port.id} VLAN ${first.port.vlan}`, en: `${first.port.id} - ${last.port.id} VLAN ${first.port.vlan}` },
            description,
            'command', { commandPattern: `interface range ${rangeSpec}|interface range ${longRangeSpec}` });
          addCandidate(candidates, deviceId, group, label, 'port',
            { tr: `${first.port.id} - ${last.port.id} VLAN komutu`, en: `${first.port.id} - ${last.port.id} VLAN command` },
            { tr: `${deviceId} üzerinde "${commandPattern}" komutunu ${startPort}-${endPort} aralığındaki portlara uygulayın.`, en: `Apply "${commandPattern}" to ports ${startPort}-${endPort} on ${deviceId}.` },
            'command', { commandPattern });
          run.forEach(({ port }) => {
            groupedAccessVlanPorts.add(port.id);
            groupedAccessVlanPorts.add(normalizePortId(port.id) || port.id.toLowerCase());
          });
        });
      });

      Object.values(devState.ports).forEach((p: DevicePort) => {
        if (p.ipAddress && p.ipAddress !== '0.0.0.0' && !p.isSubinterface) {
          addCandidate(candidates, deviceId, group, label, 'interface',
            { tr: `${p.id} IP Yapılandırması`, en: `${p.id} IP Configuration` },
            { tr: `${deviceId} cihazının ${p.id} arayüzüne ${p.ipAddress} IP adresini atayın.`, en: `Assign IP ${p.ipAddress} to interface ${p.id} on ${deviceId}.` },
            'command', { commandPattern: `ip address ${p.ipAddress}` });
        }

        if (p.wifi?.ssid) {
          addCandidate(candidates, deviceId, group, label, 'wifi',
            { tr: `${p.id} WLAN Yapılandırması`, en: `${p.id} WLAN Configuration` },
            { tr: `${deviceId} cihazının ${p.id} arayüzünde SSID="${p.wifi.ssid}" olacak şekilde kablosuz ağ oluşturun.`, en: `Configure wireless network on ${deviceId} interface ${p.id} with SSID="${p.wifi.ssid}".` },
            'config', { configKey: `ports.${p.id}.wifi.ssid`, configValue: p.wifi.ssid });
        }

        const extendedPort = p as DevicePort & { allowedVlans?: number[] | string; nativeVlan?: number };
        if (extendedPort.mode === 'trunk') {
          addCandidate(candidates, deviceId, group, label, 'port',
            { tr: `${p.id} Trunk`, en: `${p.id} Trunk` },
            { tr: `${deviceId} cihazının ${p.id} portunu trunk moduna alın.`, en: `Configure ${p.id} as trunk port on ${deviceId}.` },
            'command', { commandPattern: `switchport mode trunk` });
          if (extendedPort.nativeVlan !== undefined) {
            addCandidate(candidates, deviceId, group, label, 'port',
              { tr: `${p.id} Native VLAN`, en: `${p.id} Native VLAN` },
              { tr: `${deviceId} ${p.id} trunk native VLAN değerini ${extendedPort.nativeVlan} yapın.`, en: `Set native VLAN ${extendedPort.nativeVlan} on ${deviceId} ${p.id}.` },
              'config', { configKey: `ports.${p.id}.nativeVlan`, configValue: extendedPort.nativeVlan });
          }
          if (extendedPort.allowedVlans !== undefined) {
            const allowed = Array.isArray(extendedPort.allowedVlans)
              ? extendedPort.allowedVlans
              : String(extendedPort.allowedVlans).split(',').map(v => Number(v.trim())).filter(Number.isFinite);
            addCandidate(candidates, deviceId, group, label, 'port',
              { tr: `${p.id} İzinli VLAN'lar`, en: `${p.id} Allowed VLANs` },
              { tr: `${deviceId} ${p.id} trunk portunda izin verilen VLAN listesini ayarlayın.`, en: `Set the allowed VLAN list on ${deviceId} ${p.id} trunk port.` },
              'config', { configKey: `ports.${p.id}.allowedVlans`, configValue: allowed });
          }
        }
        if (extendedPort.mode === 'access' && extendedPort.vlan && extendedPort.vlan !== 1 && extendedPort.vlan !== 1002 && extendedPort.vlan !== 1003 && extendedPort.vlan !== 1004 && extendedPort.vlan !== 1005 && !groupedAccessVlanPorts.has(p.id) && !groupedAccessVlanPorts.has(normalizePortId(p.id) || p.id.toLowerCase())) {
          addCandidate(candidates, deviceId, group, label, 'port',
            { tr: `${p.id} VLAN ${extendedPort.vlan}`, en: `${p.id} VLAN ${extendedPort.vlan}` },
            { tr: `${deviceId} cihazının ${p.id} portunu VLAN ${extendedPort.vlan}'a atayın.`, en: `Assign ${deviceId} port ${p.id} to VLAN ${extendedPort.vlan}.` },
            'command', { commandPattern: `switchport access vlan ${extendedPort.vlan}` });
        }
        if (extendedPort.description) {
          addCandidate(candidates, deviceId, group, label, 'port',
            { tr: `${p.id} Açıklaması`, en: `${p.id} Description` },
            { tr: `${deviceId} cihazının ${p.id} portuna açıklama ekleyin.`, en: `Add description to ${deviceId} port ${p.id}.` },
            'command', { commandPattern: `description ${extendedPort.description}` });
        }
        if (extendedPort.portSecurity?.enabled) {
          addCandidate(candidates, deviceId, group, label, 'port',
            { tr: `${p.id} Port Güvenliği`, en: `${p.id} Port Security` },
            { tr: `${deviceId} cihazının ${p.id} portunda port güvenliğini etkinleştirin.`, en: `Enable port security on ${deviceId} port ${p.id}.` },
            'command', { commandPattern: `switchport port-security` });
        }
        if (extendedPort.mode === 'routed') {
          addCandidate(candidates, deviceId, group, label, 'port',
            { tr: `${p.id} Routed Port`, en: `${p.id} Routed Port` },
            { tr: `${deviceId} cihazının ${p.id} portunu routed moda alın.`, en: `Configure ${deviceId} port ${p.id} as routed port.` },
            'command', { commandPattern: `no switchport` });
        }
      });
    }

    // 5. DHCP pools
    const dhcpPools = devState?.dhcpPools as Record<string, Record<string, unknown>> | undefined;
    if (dhcpPools) {
      Object.entries(dhcpPools).forEach(([name, pool]) => {
        getCliDhcpPoolFields(pool).forEach(({ field, label: fieldLabel, value }) => {
          addCandidate(candidates, deviceId, group, label, 'dhcp',
            { tr: `DHCP Havuzu ${name} - ${fieldLabel.tr}`, en: `DHCP Pool ${name} - ${fieldLabel.en}` },
            { tr: `${deviceId} üzerinde "${name}" DHCP havuzunun ${fieldLabel.tr.toLowerCase()} ayarını yapılandırın.`, en: `Configure the ${fieldLabel.en.toLowerCase()} setting of DHCP pool "${name}" on ${deviceId}.` },
            'config', { configKey: `dhcpPools.${name}.${field}`, configValue: value });
        });
      });
    }

    // 6. Services (DNS, HTTP, etc.)
    const services = ((d as unknown as { services?: Record<string, unknown> }).services ?? (devState?.services ?? {})) as Record<string, unknown>;
    if (services) {
      const serviceLabels: Record<string, { tr: string; en: string }> = {
        dns: { tr: 'DNS', en: 'DNS' },
        http: { tr: 'HTTP', en: 'HTTP' },
        dhcp: { tr: 'DHCP', en: 'DHCP' },
        ftp: { tr: 'FTP', en: 'FTP' },
        mail: { tr: 'Mail', en: 'Mail' },
        ntp: { tr: 'NTP', en: 'NTP' },
        syslog: { tr: 'Syslog', en: 'Syslog' },
      };
      Object.entries(services).forEach(([serviceName, rawService]) => {
        if (!rawService || typeof rawService !== 'object') return;
        const service = rawService as ServiceValue;
        if (service.enabled !== true) return;
        const svcLabel = serviceLabels[serviceName] || { tr: serviceName.toUpperCase(), en: serviceName.toUpperCase() };

        addCandidate(candidates, deviceId, group, label, 'service',
          { tr: `${svcLabel.tr} Servisini Etkinleştir`, en: `Enable ${svcLabel.en} Service` },
          { tr: `${deviceId} üzerinde ${svcLabel.tr} servisini aktif edin.`, en: `Enable ${svcLabel.en} service on ${deviceId}.` },
          'config', { configKey: `services.${serviceName}.enabled`, configValue: true });

        Object.entries(service).forEach(([property, value]) => {
          if (property === 'enabled' || value === undefined || value === null) return;
          if (Array.isArray(value)) {
            value.forEach((item) => {
              if (!item || typeof item !== 'object') return;
              // DHCP pools carry several independent settings (name, range,
              // mask, max users, gateway, DNS) — grade each field separately.
              if (serviceName === 'dhcp' && property === 'pools') {
                const pool = item as Record<string, unknown>;
                const poolName = String(pool.poolName ?? pool.name ?? '');
                getDhcpServicePoolFieldTasks(pool).forEach(({ label: fieldLabel, configValue }) => {
                  addCandidate(candidates, deviceId, group, label, 'service',
                    { tr: `DHCP ${poolName} ${fieldLabel.tr}`, en: `DHCP ${poolName} ${fieldLabel.en}` },
                    {
                      tr: `${deviceId} DHCP havuzu "${poolName}" için ${fieldLabel.tr.toLowerCase()} ayarını yapılandırın.`,
                      en: `Configure ${fieldLabel.en.toLowerCase()} for DHCP pool "${poolName}" on ${deviceId}.`,
                    },
                    'config', { configKey: `services.${serviceName}.${property}`, configValue: [configValue] });
                });
                return;
              }
              const itemLabel = (item as Record<string, unknown>).domain ||
                (item as Record<string, unknown>).poolName ||
                (item as Record<string, unknown>).name || property;
              addCandidate(candidates, deviceId, group, label, 'service',
                { tr: `${svcLabel.tr} ${String(itemLabel)}`, en: `${svcLabel.en} ${String(itemLabel)}` },
                { tr: `${deviceId} üzerinde ${svcLabel.tr} ${String(itemLabel)} ayarını yapılandırın.`, en: `Configure ${svcLabel.en} ${String(itemLabel)} on ${deviceId}.` },
                'config', { configKey: `services.${serviceName}.${property}`, configValue: [item] });
            });
          } else if (typeof value !== 'object') {
            addCandidate(candidates, deviceId, group, label, 'service',
              { tr: `${svcLabel.tr} ${property}`, en: `${svcLabel.en} ${property}` },
              { tr: `${deviceId} üzerinde ${svcLabel.tr} servisinin ${property} değerini yapılandırın.`, en: `Configure ${property} for the ${svcLabel.en} service on ${deviceId}.` },
              'config', { configKey: `services.${serviceName}.${property}`, configValue: value });
          }
        });
      });
    }

    // 7. Security
    const security = devState?.security;
    if (security) {
      if (security.enableSecret) {
        addCandidate(candidates, deviceId, group, label, 'security',
          { tr: 'Enable Secret', en: 'Enable Secret' },
          { tr: `${deviceId} üzerinde enable secret şifresi belirleyin.`, en: `Set enable secret password on ${deviceId}.` },
          'command', { commandPattern: `enable secret ${security.enableSecret}` });
      }
      const extendedSecurity = security as (typeof security & {
        enablePassword?: string;
        vtyLines?: { transportInput?: ('ssh' | 'telnet' | 'all' | 'none')[] };
      }) | undefined;
      if (extendedSecurity?.enablePassword) {
        addCandidate(candidates, deviceId, group, label, 'security',
          { tr: 'Enable Password', en: 'Enable Password' },
          { tr: `${deviceId} üzerinde enable password şifresi belirleyin.`, en: `Set the enable password on ${deviceId}.` },
          'command', { commandPattern: `enable password ${extendedSecurity.enablePassword}` });
      }
      if (security.consoleLine?.password) {
        addCandidate(candidates, deviceId, group, label, 'security',
          { tr: 'Console Şifresi', en: 'Console Password' },
          { tr: `${deviceId} üzerinde console hattına şifre ve login ekleyin.`, en: `Set console line password and login on ${deviceId}.` },
          'command', { commandPattern: 'line con 0' });
      }
      if (security.vtyLines?.password) {
        addCandidate(candidates, deviceId, group, label, 'security',
          { tr: 'VTY Şifresi', en: 'VTY Password' },
          { tr: `${deviceId} üzerinde VTY hatlarına şifre ve login ekleyin.`, en: `Set VTY line password and login on ${deviceId}.` },
          'command', { commandPattern: 'line vty' });
      }
      if (security.servicePasswordEncryption) {
        addCandidate(candidates, deviceId, group, label, 'security',
          { tr: 'Şifre Şifreleme', en: 'Password Encryption' },
          { tr: `${deviceId} üzerinde şifre şifrelemeyi etkinleştirin.`, en: `Enable password encryption on ${deviceId}.` },
          'command', { commandPattern: 'service password-encryption' });
      }
      const transportInput = extendedSecurity?.vtyLines?.transportInput ?? [];
      for (const protocol of ['ssh', 'telnet'] as const) {
        if (transportInput.includes(protocol)) {
          addCandidate(candidates, deviceId, group, label, 'security',
            { tr: `VTY ${protocol.toUpperCase()} Erişimi`, en: `VTY ${protocol.toUpperCase()} Access` },
            { tr: `${deviceId} VTY hatlarında ${protocol.toUpperCase()} erişimini etkinleştirin.`, en: `Enable ${protocol.toUpperCase()} access on ${deviceId} VTY lines.` },
            'command', { commandPattern: `transport input ${protocol}` });
        }
      }
      if ((security.users?.length ?? 0) > 0) {
        (security.users ?? []).forEach((u: { username: string }) => {
          addCandidate(candidates, deviceId, group, label, 'security',
            { tr: `Kullanıcı: ${u.username}`, en: `User: ${u.username}` },
            { tr: `${deviceId} üzerinde "${u.username}" kullanıcısını oluşturun.`, en: `Create user "${u.username}" on ${deviceId}.` },
            'command', { commandPattern: `username ${u.username}` });
        });
      }
    }

    // 8. Static routes / IP routing / routing protocol
    const staticRoutes = devState?.staticRoutes;
    if ((staticRoutes?.length ?? 0) > 0) {
      (staticRoutes ?? []).forEach((r: { destination: string; prefixLength: number }) => {
        addCandidate(candidates, deviceId, group, label, 'static-route',
          { tr: `Statik Rota: ${r.destination}`, en: `Static Route: ${r.destination}` },
          { tr: `${deviceId} üzerinde ${r.destination}/${r.prefixLength} ağına statik rota ekleyin.`, en: `Add static route to ${r.destination}/${r.prefixLength} on ${deviceId}.` },
          'command', { commandPattern: `ip route ${r.destination}` });
      });
    }
    if (devState?.ipRouting) {
      addCandidate(candidates, deviceId, group, label, 'routing',
        { tr: 'IP Routing', en: 'IP Routing' },
        { tr: `${deviceId} üzerinde IP routing'i etkinleştirin.`, en: `Enable IP routing on ${deviceId}.` },
        'command', { commandPattern: 'ip routing' });
    }
    if (devState?.routingProtocol === 'rip') {
      addCandidate(candidates, deviceId, group, label, 'routing',
        { tr: 'RIP Protokolü', en: 'RIP Protocol' },
        { tr: `${deviceId} üzerinde RIP routing protokolünü yapılandırın.`, en: `Configure RIP routing protocol on ${deviceId}.` },
        'command', { commandPattern: 'router rip' });
    }
    if (devState?.routingProtocol === 'ospf') {
      addCandidate(candidates, deviceId, group, label, 'routing',
        { tr: 'OSPF Protokolü', en: 'OSPF Protocol' },
        { tr: `${deviceId} üzerinde OSPF routing protokolünü yapılandırın.`, en: `Configure OSPF routing protocol on ${deviceId}.` },
        'command', { commandPattern: 'router ospf' });
    }

    // 9. Running config commands
    const runningConfig = devState ? (devState as DeviceState & { runningConfig?: unknown }).runningConfig : undefined;
    if (Array.isArray(runningConfig)) {
      const emitCommandCandidate = (command: string) => {
        if (!command || command === '!' || command === 'end' || command === 'exit' || command.startsWith('!')) return;
        addCandidate(candidates, deviceId, group, label, 'command',
          { tr: `${deviceId} komutu: ${command}`, en: `${deviceId} command: ${command}` },
          { tr: `${deviceId} üzerinde "${command}" komutunu çalıştırın.`, en: `Execute "${command}" on ${deviceId}.` },
          'command', { commandPattern: command });
      };

      groupRunningConfigCommands(examRunningConfigCommands(runningConfig, projectData, deviceId)).forEach((entry) => {
        if (entry.kind === 'range') {
          // Contiguous ports sharing the same sub-commands collapse into a
          // single `interface range` task plus one task per shared command.
          addCandidate(candidates, deviceId, group, label, 'command',
            { tr: `${entry.firstInterface} - ${entry.lastInterface} arayüz aralığı`, en: `${entry.firstInterface} - ${entry.lastInterface} interface range` },
            {
              tr: `${deviceId} cihazında ${entry.firstInterface} - ${entry.lastInterface} arayüzlerini "interface range ${entry.spec}" komutuyla birlikte yapılandırın.`,
              en: `Configure ${entry.firstInterface} - ${entry.lastInterface} interfaces on ${deviceId} together using "interface range ${entry.spec}".`,
            },
            'command', { commandPattern: `interface range ${entry.spec}|interface range ${entry.longSpec}` });
          entry.commands.forEach(emitCommandCandidate);
        } else {
          emitCommandCandidate(entry.command);
        }
      });
    }

    // 10. Connections sourced from this device
    (connectionBySource.get(deviceId) ?? []).forEach((conn) => {
      addCandidate(candidates, deviceId, group, label, 'connection',
        { tr: 'Fiziksel Bağlantı', en: 'Physical Connection' },
        {
          tr: `${conn.sourceDeviceId} (${conn.sourcePort}) ile ${conn.targetDeviceId} (${conn.targetPort}) arasını bağlayın.`,
          en: `Connect ${conn.sourceDeviceId} (${conn.sourcePort}) to ${conn.targetDeviceId} (${conn.targetPort}).`
        },
        'connection', {
          sourceDevice: conn.sourceDeviceId,
          sourcePort: conn.sourcePort,
          targetDevice: conn.targetDeviceId,
          targetPort: conn.targetPort,
          cableType: conn.cableType as 'straight' | 'crossover' | 'console',
        });
    });
  });

  // 11. CLI commands extracted from notes
  extractCliCommandsFromNotes(projectData.topology?.notes ?? []).forEach((cmd) => {
    addCandidate(candidates, 'note-cmd', 'pc', 'Not Komutları', 'command',
      { tr: `Komut: ${cmd}`, en: `Command: ${cmd}` },
      { tr: `"${cmd}" komutunu çalıştırın.`, en: `Execute the command "${cmd}".` },
      'command', { commandPattern: cmd });
  });

  return candidates;
}
