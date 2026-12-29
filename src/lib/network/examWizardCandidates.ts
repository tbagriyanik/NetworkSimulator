import { ProjectData, ProjectDevice, DeviceState, DevicePort, ExamTask } from './examTypes';
import { extractCliCommandsFromNotes, extractPcConfigsFromNotes, extractConnectionsFromNotes } from './examNoteExtractors';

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

function deviceLabel(device: ProjectDevice | undefined, state: DeviceState | undefined, fallbackId: string): string {
  return state?.hostname || device?.name || fallbackId;
}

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
  candidates.push({
    id: `wizard-${deviceId}-${category}-${candidates.filter((c) => c.deviceId === deviceId && c.category === category).length}`,
    deviceId,
    deviceType,
    deviceLabel,
    category,
    title,
    description,
    checkType: type,
    checkParams: (type === 'command' || type === 'config') && deviceId !== 'note-cmd'
      ? { ...params, targetDeviceId: params?.targetDeviceId || deviceId }
      : params,
    weight,
  });
}

/**
 * Returns every independently gradable exam item found in a project JSON,
 * grouped per device and ordered: PCs first, then switches, then routers.
 * The caller decides which candidates to include in the exam.
 */
export function getExamWizardCandidates(projectData: ProjectData, _language: 'tr' | 'en'): ExamWizardCandidate[] {
  const candidates: ExamWizardCandidate[] = [];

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

  orderedDevices.forEach(({ device: d }) => {
    const deviceId = d.id;
    const state = stateById.get(deviceId);
    const devState: DeviceState | undefined = state?.state;
    const label = deviceLabel(d, devState, deviceId);
    const group = deviceGroup(d.type) as WizardDeviceGroup;

    // 1. Hostname
    if (devState?.hostname && devState.hostname !== 'Switch' && devState.hostname !== 'Router' && devState.hostname !== 'L3-Switch') {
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
        if (extendedPort.mode === 'access' && extendedPort.vlan && extendedPort.vlan !== 1 && extendedPort.vlan !== 1002 && extendedPort.vlan !== 1003 && extendedPort.vlan !== 1004 && extendedPort.vlan !== 1005) {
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
    const dhcpPools = devState?.dhcpPools as Record<string, { network: string }> | undefined;
    if (dhcpPools) {
      Object.entries(dhcpPools).forEach(([name, pool]) => {
        addCandidate(candidates, deviceId, group, label, 'dhcp',
          { tr: `DHCP Havuzu: ${name}`, en: `DHCP Pool: ${name}` },
          { tr: `${deviceId} üzerinde "${name}" isminde, ${pool.network} ağını dağıtan bir DHCP havuzu oluşturun.`, en: `Create a DHCP pool named "${name}" on ${deviceId} for network ${pool.network}.` },
          'config', { configKey: `dhcpPools.${name}.network`, configValue: pool.network });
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
      runningConfig.forEach((rawCommand) => {
        if (typeof rawCommand !== 'string') return;
        const command = rawCommand.trim();
        if (!command || command === '!' || command === 'end' || command === 'exit' || command.startsWith('!')) return;
        addCandidate(candidates, deviceId, group, label, 'command',
          { tr: `${deviceId} komutu: ${command}`, en: `${deviceId} command: ${command}` },
          { tr: `${deviceId} üzerinde "${command}" komutunu çalıştırın.`, en: `Execute "${command}" on ${deviceId}.` },
          'command', { commandPattern: command });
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
