import { ProjectData, ExamProject, ExamTask } from './examTypes';
import { DevicePort, ProjectDevice } from './examTypes';
import { extractCliCommandsFromNotes, extractPcConfigsFromNotes, extractConnectionsFromNotes } from './examNoteExtractors';
import { deterministicIdWithPrefix } from './randomServices';
import { examRunningConfigCommands } from './examRunningConfig';
import { groupRunningConfigCommands } from './examRunningConfigGrouper';
import { getDhcpServicePoolFieldTasks, getCliDhcpPoolFields } from './examDhcpPoolFields';

type ServiceValue = Record<string, unknown>;

/** Convert a configured PC/server service into independently gradable tasks. */
function addServiceTasks(
  deviceId: string,
  services: Record<string, unknown>,
  addTask: (deviceId: string, title: { tr: string; en: string }, desc: { tr: string; en: string }, type: ExamTask['checkType'], params: ExamTask['checkParams']) => void
) {
  const labels: Record<string, { tr: string; en: string }> = {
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
    const label = labels[serviceName] || { tr: serviceName.toUpperCase(), en: serviceName.toUpperCase() };
    const addProperty = (property: string, value: unknown) => {
      if (value === undefined || value === null || typeof value === 'object') return;
      addTask(deviceId,
        { tr: `${label.tr} ${property}`, en: `${label.en} ${property}` },
        { tr: `${deviceId} üzerinde ${label.tr} servisinin ${property} değerini yapılandırın.`, en: `Configure ${property} for the ${label.en} service on ${deviceId}.` },
        'config',
        { configKey: `services.${serviceName}.${property}`, configValue: value }
      );
    };

    if (service.enabled === true) {
      addTask(deviceId,
        { tr: `${label.tr} Servisini Etkinleştir`, en: `Enable ${label.en} Service` },
        { tr: `${deviceId} üzerinde ${label.tr} servisini aktif edin.`, en: `Enable ${label.en} service on ${deviceId}.` },
        'config',
        { configKey: `services.${serviceName}.enabled`, configValue: true }
      );
    }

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
              addTask(deviceId,
                { tr: `DHCP ${poolName} ${fieldLabel.tr}`, en: `DHCP ${poolName} ${fieldLabel.en}` },
                {
                  tr: `${deviceId} DHCP havuzu "${poolName}" için ${fieldLabel.tr.toLowerCase()} ayarını yapılandırın.`,
                  en: `Configure ${fieldLabel.en.toLowerCase()} for DHCP pool "${poolName}" on ${deviceId}.`,
                },
                'config',
                { configKey: `services.${serviceName}.${property}`, configValue: [configValue] }
              );
            });
            return;
          }
          const itemLabel = (item as Record<string, unknown>).domain ||
            (item as Record<string, unknown>).poolName ||
            (item as Record<string, unknown>).name || property;
          addTask(deviceId,
            { tr: `${label.tr} ${String(itemLabel)}`, en: `${label.en} ${String(itemLabel)}` },
            { tr: `${deviceId} üzerinde ${label.tr} ${String(itemLabel)} ayarını yapılandırın.`, en: `Configure ${label.en} ${String(itemLabel)} on ${deviceId}.` },
            'config',
            { configKey: `services.${serviceName}.${property}`, configValue: [item] }
          );
        });
      } else {
        addProperty(property, value);
      }
    });
  });
}

/**
 * Automatically generates exam tasks from a project data object.
 * Analyzes connections, hostnames, IP configs, and VLANs.
 * Also extracts CLI commands from topology notes.
 */
export function generateExamFromProject(projectData: ProjectData, language: 'tr' | 'en'): ExamProject {
  const isTr = language === 'tr';
  let tasks: ExamTask[] = [];

  // 0. Use existing tasks/steps if present, but filter out completed ones and connection tasks.
  const sourceItems = projectData.tasks || projectData.steps || [];
  if (sourceItems.length > 0) {
    const seenItems = new Set<string>();
    tasks = sourceItems
      .filter((item: ExamTask) => {
        if (item.completed || item.checkType === 'connection') return false;
        const key = `${item.checkType}-${JSON.stringify(item.checkParams)}`;
        if (seenItems.has(key)) return false;
        seenItems.add(key);
        return true;
      })
      .map((item: ExamTask) => ({
        ...item,
        id: item.id || deterministicIdWithPrefix('task'),
        completed: false,
        completedAt: undefined
      }));
  }

  const addDeviceTask = (deviceId: string, title: { tr: string; en: string }, desc: { tr: string; en: string }, type: ExamTask['checkType'], params: ExamTask['checkParams']) => {
    const taskParams = (type === 'command' || type === 'config') && deviceId !== 'note-cmd'
      ? { ...params, targetDeviceId: params?.targetDeviceId || deviceId }
      : params;
    // Deduplication - don't add the same task twice
    const isDuplicate = tasks.some(t =>
      t.checkType === type &&
      JSON.stringify(t.checkParams) === JSON.stringify(taskParams)
    );
    if (isDuplicate) return;

    tasks.push({
      id: `task-${deviceId}-${tasks.length}`,
      title,
      description: desc,
      weight: 0, // Will be balanced later
      checkType: type,
      checkParams: taskParams,
      completed: false
    });
  };

  // 1. Hostname Tasks
  if (Array.isArray(projectData.devices)) {
    projectData.devices.forEach((d: ProjectDevice) => {
      if (d.state?.hostname && d.state.hostname !== 'Switch' && d.state.hostname !== 'Router' && d.state.hostname !== 'L3-Switch') {
        addDeviceTask(d.id,
          { tr: `${d.id} Hostname Ayarı`, en: `${d.id} Hostname Config` },
          { tr: `${d.id} cihazının ismini "${d.state.hostname}" olarak ayarlayın.`, en: `Set hostname of ${d.id} to "${d.state.hostname}".` },
          'command',
          { commandPattern: `hostname ${d.state.hostname}` }
        );
      }
    });
  }

  // 2. Physical Connection Tasks - skip already-active connections
  if ((projectData.topology?.connections?.length ?? 0) > 0) {
    (projectData.topology?.connections ?? [])
      .filter((conn: { sourceDeviceId: string; sourcePort: string; targetDeviceId: string; targetPort: string; cableType: string; active?: boolean; }) => !conn.active)
      .forEach((conn: { sourceDeviceId: string; sourcePort: string; targetDeviceId: string; targetPort: string; cableType: string; active?: boolean; }) => {
        addDeviceTask(conn.sourceDeviceId,
          { tr: 'Fiziksel Bağlantı', en: 'Physical Connection' },
          {
            tr: `${conn.sourceDeviceId} (${conn.sourcePort}) ile ${conn.targetDeviceId} (${conn.targetPort}) arasını bağlayın.`,
            en: `Connect ${conn.sourceDeviceId} (${conn.sourcePort}) to ${conn.targetDeviceId} (${conn.targetPort}).`
          },
          'connection',
          {
            sourceDevice: conn.sourceDeviceId,
            sourcePort: conn.sourcePort,
            targetDevice: conn.targetDeviceId,
            targetPort: conn.targetPort,
            cableType: conn.cableType as 'straight' | 'crossover' | 'console'
          }
        );
      });
  }

  // 2b. Connection tasks extracted from notes
  const noteConnections = extractConnectionsFromNotes(projectData.topology?.notes ?? []);
  noteConnections.forEach(conn => {
    addDeviceTask(conn.sourceDevice,
      { tr: 'Fiziksel Bağlantı (Not)', en: 'Physical Connection (Note)' },
      {
        tr: `${conn.sourceDevice} (${conn.sourcePort || 'uygun port'}) ile ${conn.targetDevice} (${conn.targetPort || 'uygun port'}) arasını bağlayın.`,
        en: `Connect ${conn.sourceDevice} (${conn.sourcePort || 'appropriate port'}) to ${conn.targetDevice} (${conn.targetPort || 'appropriate port'}).`
      },
      'connection',
      {
        sourceDevice: conn.sourceDevice,
        sourcePort: conn.sourcePort,
        targetDevice: conn.targetDevice,
        targetPort: conn.targetPort,
      }
    );
  });

  // 3. PC IP Configuration Tasks from Topology Devices
  if ((projectData.topology?.devices?.length ?? 0) > 0) {
    projectData.topology?.devices?.forEach((d: ProjectDevice) => {
      const ipConfigMode = (d as ProjectDevice & { ipConfigMode?: string }).ipConfigMode || 'static';
      if (d.type === 'pc') {
        addDeviceTask(d.id,
          { tr: `${d.name || d.id} IP Alma Modu`, en: `${d.name || d.id} IP Mode` },
          { tr: `${d.name || d.id} için ${ipConfigMode === 'dhcp' ? 'DHCP ile otomatik' : 'statik'} IP modunu seçin.`, en: `Select ${ipConfigMode === 'dhcp' ? 'DHCP automatic' : 'static'} IP mode for ${d.name || d.id}.` },
          'config',
          { configKey: `pc.${d.id}.ipConfigMode`, configValue: ipConfigMode }
        );
      }
      if (d.type === 'pc' && d.ip && d.ip !== '') {
        addDeviceTask(d.id,
          { tr: `${d.name || d.id} IP Yapılandırması`, en: `${d.name || d.id} IP Configuration` },
          {
            tr: `${d.name || d.id} cihazına IP ${d.ip}${d.subnet ? ', Subnet ' + d.subnet : ''}${d.gateway ? ', Gateway ' + d.gateway : ''} atayın.`,
            en: `Assign IP ${d.ip}${d.subnet ? ', Subnet ' + d.subnet : ''}${d.gateway ? ', Gateway ' + d.gateway : ''} to ${d.name || d.id}.`
          },
          'config',
          {
            configKey: `pc.${d.id}.ip`,
            configValue: d.ip,
            subnetMask: d.subnet,
          }
        );
      }
    });
  }

  // 3b. PC IP Configuration Tasks from Notes
  const notePcConfigs = extractPcConfigsFromNotes(projectData.topology?.notes ?? []);
  notePcConfigs.forEach(pcConfig => {
    // Only add if a topology device with this id exists and has matching ip
    const topoDevice = projectData.topology?.devices?.find((d: ProjectDevice) =>
      d.id === pcConfig.deviceId
    );
    if (topoDevice && topoDevice.ip && topoDevice.ip !== '') {
      // Already added from topology data above
      return;
    }
    const deviceLabel = pcConfig.deviceId.toUpperCase();
    addDeviceTask(pcConfig.deviceId,
      { tr: `${deviceLabel} IP Yapılandırması`, en: `${deviceLabel} IP Configuration` },
      {
        tr: `${deviceLabel} cihazına IP ${pcConfig.ip}${pcConfig.subnet ? ', Subnet ' + pcConfig.subnet : ''}${pcConfig.gateway ? ', Gateway ' + pcConfig.gateway : ''}${pcConfig.dns ? ', DNS ' + pcConfig.dns : ''} atayın.`,
        en: `Assign IP ${pcConfig.ip}${pcConfig.subnet ? ', Subnet ' + pcConfig.subnet : ''}${pcConfig.gateway ? ', Gateway ' + pcConfig.gateway : ''}${pcConfig.dns ? ', DNS ' + pcConfig.dns : ''} to ${deviceLabel}.`
      },
      'config',
      {
        configKey: `pc.${pcConfig.deviceId}.ip`,
        configValue: pcConfig.ip,
        subnetMask: pcConfig.subnet,
      }
    );
  });

  // 4. VLAN & Interface Tasks (Simplified)
  if (Array.isArray(projectData.devices)) {
    projectData.devices.forEach((d: ProjectDevice) => {
      // Every non-default VLAN is a required exam item. The previous generator
      // only inspected port assignments, which silently omitted empty VLANs and
      // VLAN names.
      const vlans = (d.state as (typeof d.state & { vlans?: Record<string, { id?: number; name?: string }> }) | undefined)?.vlans;
      if (vlans) {
        Object.entries(vlans).forEach(([id, vlan]) => {
          const vlanId = Number(vlan.id ?? id);
          if (!Number.isInteger(vlanId) || [1002, 1003, 1004, 1005].includes(vlanId)) return;
          if (vlanId === 1 && (!vlan.name || vlan.name.toLowerCase() === 'default')) return;
          addDeviceTask(d.id,
            { tr: `${d.id} VLAN ${vlanId}`, en: `${d.id} VLAN ${vlanId}` },
            { tr: `${d.id} üzerinde VLAN ${vlanId}${vlan.name ? ` (${vlan.name})` : ''} oluşturun.`, en: `Create VLAN ${vlanId}${vlan.name ? ` (${vlan.name})` : ''} on ${d.id}.` },
            'command',
            { commandPattern: `vlan ${vlanId}` }
          );
          if (vlan.name) {
            addDeviceTask(d.id,
              { tr: `VLAN ${vlanId} Adı`, en: `VLAN ${vlanId} Name` },
              { tr: `VLAN ${vlanId} adını "${vlan.name}" yapın.`, en: `Set VLAN ${vlanId} name to "${vlan.name}".` },
              'config',
              { configKey: `vlans.${vlanId}.name`, configValue: vlan.name }
            );
          }
        });
      }

      // Interface IPs (Router/L3 Switch) & WLAN
      if (d.state?.ports) {
        Object.values(d.state.ports).forEach((p: DevicePort) => {
          if (p.ipAddress && p.ipAddress !== '0.0.0.0' && !p.isSubinterface) {
            addDeviceTask(d.id,
              { tr: `${p.id} IP Yapılandırması`, en: `${p.id} IP Configuration` },
              {
                tr: `${d.id} cihazının ${p.id} arayüzüne ${p.ipAddress} IP adresini atayın.`,
                en: `Assign IP ${p.ipAddress} to interface ${p.id} on ${d.id}.`
              },
              'command',
              { commandPattern: `ip address ${p.ipAddress}` }
            );
          }

          if (p.wifi?.ssid) {
            addDeviceTask(d.id,
              { tr: `${p.id} WLAN Yapılandırması`, en: `${p.id} WLAN Configuration` },
              {
                tr: `${d.id} cihazının ${p.id} arayüzünde SSID="${p.wifi.ssid}" olacak şekilde kablosuz ağ oluşturun.`,
                en: `Configure wireless network on ${d.id} interface ${p.id} with SSID="${p.wifi.ssid}".`
              },
              'config',
              {
                configKey: `ports.${p.id}.wifi.ssid`,
                configValue: p.wifi.ssid
              }
            );
          }
        });
      }

      // DHCP Pools
      if (d.state?.dhcpPools) {
        Object.entries(d.state.dhcpPools).forEach(([name, pool]: [string, Record<string, unknown>]) => {
          getCliDhcpPoolFields(pool).forEach(({ field, label: fieldLabel, value }) => {
            addDeviceTask(d.id,
              { tr: `DHCP Havuzu ${name} - ${fieldLabel.tr}`, en: `DHCP Pool ${name} - ${fieldLabel.en}` },
              {
                tr: `${d.id} üzerinde "${name}" DHCP havuzunun ${fieldLabel.tr.toLowerCase()} ayarını yapılandırın.`,
                en: `Configure the ${fieldLabel.en.toLowerCase()} setting of DHCP pool "${name}" on ${d.id}.`,
              },
              'config',
              {
                configKey: `dhcpPools.${name}.${field}`,
                configValue: value,
              }
            );
          });
        });
      }

      // DNS & HTTP Services
      if (d.state?.services) {
        addServiceTasks(d.id, d.state.services, addDeviceTask);
      }
    });
  }

  // PC services live on topology devices (not in the switch-state collection).
  // Include every configured service and its meaningful settings.
  (projectData.topology?.devices ?? []).forEach((d) => {
    const services = (d as unknown as { services?: Record<string, unknown> }).services;
    if (services) addServiceTasks(d.id, services, addDeviceTask);
  });

  // 5. Comprehensive Device Configuration Tasks (Security, Routing, Ports)
  if (Array.isArray(projectData.devices)) {
    projectData.devices.forEach((d: ProjectDevice) => {
      if (!d.state) return;

      // runningConfig is the authoritative list for commands that do not have
      // a dedicated state field yet (RSA/SSH, ACL, NAT, encryption, banners,
      // shutdown/no shutdown, protocol subcommands, etc.).
      const runningConfig = (d.state as typeof d.state & { runningConfig?: unknown }).runningConfig;
      if (Array.isArray(runningConfig)) {
        const emitCommandTask = (command: string) => {
          if (!command || command === '!' || command === 'end' || command === 'exit' || command.startsWith('!')) return;
          addDeviceTask(d.id,
            { tr: `${d.id} komutu: ${command}`, en: `${d.id} command: ${command}` },
            { tr: `${d.id} üzerinde "${command}" komutunu çalıştırın.`, en: `Execute "${command}" on ${d.id}.` },
            'command',
            { commandPattern: command }
          );
        };

        groupRunningConfigCommands(examRunningConfigCommands(runningConfig, projectData, d.id)).forEach((entry) => {
          if (entry.kind === 'range') {
            addDeviceTask(d.id,
              { tr: `${entry.firstInterface} - ${entry.lastInterface} arayüz aralığı`, en: `${entry.firstInterface} - ${entry.lastInterface} interface range` },
              {
                tr: `${d.id} cihazında ${entry.firstInterface} - ${entry.lastInterface} arayüzlerini "interface range ${entry.spec}" komutuyla birlikte yapılandırın.`,
                en: `Configure ${entry.firstInterface} - ${entry.lastInterface} interfaces on ${d.id} together using "interface range ${entry.spec}".`,
              },
              'command',
              { commandPattern: `interface range ${entry.spec}|interface range ${entry.longSpec}` }
            );
            entry.commands.forEach(emitCommandTask);
          } else {
            emitCommandTask(entry.command);
          }
        });
      }

      // Security: enable secret
      if (d.state.security?.enableSecret) {
        addDeviceTask(d.id,
          { tr: `Enable Secret`, en: `Enable Secret` },
          { tr: `${d.id} üzerinde enable secret şifresi belirleyin.`, en: `Set enable secret password on ${d.id}.` },
          'command',
          { commandPattern: `enable secret ${d.state.security.enableSecret}` }
        );
      }

      const extendedSecurity = d.state.security as (typeof d.state.security & {
        enablePassword?: string;
        vtyLines?: { transportInput?: ('ssh' | 'telnet' | 'all' | 'none')[] };
      }) | undefined;
      if (extendedSecurity?.enablePassword) {
        addDeviceTask(d.id,
          { tr: 'Enable Password', en: 'Enable Password' },
          { tr: `${d.id} üzerinde enable password şifresi belirleyin.`, en: `Set the enable password on ${d.id}.` },
          'command',
          { commandPattern: `enable password ${extendedSecurity.enablePassword}` }
        );
      }

      // Security: console line password
      if (d.state.security?.consoleLine?.password) {
        addDeviceTask(d.id,
          { tr: `Console Şifresi`, en: `Console Password` },
          { tr: `${d.id} üzerinde console hattına şifre ve login ekleyin.`, en: `Set console line password and login on ${d.id}.` },
          'command',
          { commandPattern: 'line con 0' }
        );
      }

      // Security: VTY line password
      if (d.state.security?.vtyLines?.password) {
        addDeviceTask(d.id,
          { tr: `VTY Şifresi`, en: `VTY Password` },
          { tr: `${d.id} üzerinde VTY hatlarına şifre ve login ekleyin.`, en: `Set VTY line password and login on ${d.id}.` },
          'command',
          { commandPattern: 'line vty' }
        );
      }

      // Security: password encryption
      if (d.state.security?.servicePasswordEncryption) {
        addDeviceTask(d.id,
          { tr: `Şifre Şifreleme`, en: `Password Encryption` },
          { tr: `${d.id} üzerinde şifre şifrelemeyi etkinleştirin.`, en: `Enable password encryption on ${d.id}.` },
          'command',
          { commandPattern: 'service password-encryption' }
        );
      }

      const transportInput = extendedSecurity?.vtyLines?.transportInput || [];
      for (const protocol of ['ssh', 'telnet'] as const) {
        if (transportInput.includes(protocol)) {
          addDeviceTask(d.id,
            { tr: `VTY ${protocol.toUpperCase()} Erişimi`, en: `VTY ${protocol.toUpperCase()} Access` },
            { tr: `${d.id} VTY hatlarında ${protocol.toUpperCase()} erişimini etkinleştirin.`, en: `Enable ${protocol.toUpperCase()} access on ${d.id} VTY lines.` },
            'command',
            { commandPattern: `transport input ${protocol}` }
          );
        }
      }

      // Security: local users
      if ((d.state.security?.users?.length ?? 0) > 0) {
        (d.state.security?.users ?? []).forEach((u: { username: string }) => {
          addDeviceTask(d.id,
            { tr: `Kullanıcı: ${u.username}`, en: `User: ${u.username}` },
            { tr: `${d.id} üzerinde "${u.username}" kullanıcısını oluşturun.`, en: `Create user "${u.username}" on ${d.id}.` },
            'command',
            { commandPattern: `username ${u.username}` }
          );
        });
      }

      // Static Routes
      if ((d.state.staticRoutes?.length ?? 0) > 0) {
        (d.state.staticRoutes ?? []).forEach((r: { destination: string; prefixLength: number }) => {
          addDeviceTask(d.id,
            { tr: `Statik Rota: ${r.destination}`, en: `Static Route: ${r.destination}` },
            { tr: `${d.id} üzerinde ${r.destination}/${r.prefixLength} ağına statik rota ekleyin.`, en: `Add static route to ${r.destination}/${r.prefixLength} on ${d.id}.` },
            'command',
            { commandPattern: `ip route ${r.destination}` }
          );
        });
      }

      // IP Routing enabled
      if (d.state.ipRouting) {
        addDeviceTask(d.id,
          { tr: `IP Routing`, en: `IP Routing` },
          { tr: `${d.id} üzerinde IP routing'i etkinleştirin.`, en: `Enable IP routing on ${d.id}.` },
          'command',
          { commandPattern: 'ip routing' }
        );
      }

      // Routing Protocol
      if (d.state.routingProtocol === 'rip') {
        addDeviceTask(d.id,
          { tr: `RIP Protokolü`, en: `RIP Protocol` },
          { tr: `${d.id} üzerinde RIP routing protokolünü yapılandırın.`, en: `Configure RIP routing protocol on ${d.id}.` },
          'command',
          { commandPattern: 'router rip' }
        );
      }
      if (d.state.routingProtocol === 'ospf') {
        addDeviceTask(d.id,
          { tr: `OSPF Protokolü`, en: `OSPF Protocol` },
          { tr: `${d.id} üzerinde OSPF routing protokolünü yapılandırın.`, en: `Configure OSPF routing protocol on ${d.id}.` },
          'command',
          { commandPattern: 'router ospf' }
        );
      }

      // Port configurations
      if (d.state.ports) {
        Object.values(d.state.ports).forEach((p: DevicePort) => {
          const extendedPort = p as DevicePort & { allowedVlans?: number[] | string; nativeVlan?: number };
          // Trunk port
          if (p.mode === 'trunk') {
            addDeviceTask(d.id,
              { tr: `${p.id} Trunk`, en: `${p.id} Trunk` },
              { tr: `${d.id} cihazının ${p.id} portunu trunk moduna alın.`, en: `Configure ${p.id} as trunk port on ${d.id}.` },
              'command',
              { commandPattern: `switchport mode trunk` }
            );
            if (extendedPort.nativeVlan !== undefined) {
              addDeviceTask(d.id,
                { tr: `${p.id} Native VLAN`, en: `${p.id} Native VLAN` },
                { tr: `${d.id} ${p.id} trunk native VLAN değerini ${extendedPort.nativeVlan} yapın.`, en: `Set native VLAN ${extendedPort.nativeVlan} on ${d.id} ${p.id}.` },
                'config',
                { configKey: `ports.${p.id}.nativeVlan`, configValue: extendedPort.nativeVlan }
              );
            }
            if (extendedPort.allowedVlans !== undefined) {
              const allowed = Array.isArray(extendedPort.allowedVlans)
                ? extendedPort.allowedVlans
                : String(extendedPort.allowedVlans).split(',').map(v => Number(v.trim())).filter(Number.isFinite);
              addDeviceTask(d.id,
                { tr: `${p.id} İzinli VLAN'lar`, en: `${p.id} Allowed VLANs` },
                { tr: `${d.id} ${p.id} trunk portunda izin verilen VLAN listesini ayarlayın.`, en: `Set the allowed VLAN list on ${d.id} ${p.id} trunk port.` },
                'config',
                { configKey: `ports.${p.id}.allowedVlans`, configValue: allowed }
              );
            }
          }

          // Port access VLAN (skip default VLAN 1 and reserved VLANs 1002-1005)
          if (p.mode === 'access' && p.vlan && p.vlan !== 1 && p.vlan !== 1002 && p.vlan !== 1003 && p.vlan !== 1004 && p.vlan !== 1005) {
            addDeviceTask(d.id,
              { tr: `${p.id} VLAN ${p.vlan}`, en: `${p.id} VLAN ${p.vlan}` },
              { tr: `${d.id} cihazının ${p.id} portunu VLAN ${p.vlan}'a atayın.`, en: `Assign ${d.id} port ${p.id} to VLAN ${p.vlan}.` },
              'command',
              { commandPattern: `switchport access vlan ${p.vlan}` }
            );
          }

          // Port description
          if (p.description) {
            addDeviceTask(d.id,
              { tr: `${p.id} Açıklaması`, en: `${p.id} Description` },
              { tr: `${d.id} cihazının ${p.id} portuna açıklama ekleyin.`, en: `Add description to ${d.id} port ${p.id}.` },
              'command',
              { commandPattern: `description ${p.description}` }
            );
          }

          // Port-security
          if (p.portSecurity?.enabled) {
            addDeviceTask(d.id,
              { tr: `${p.id} Port Güvenliği`, en: `${p.id} Port Security` },
              { tr: `${d.id} cihazının ${p.id} portunda port güvenliğini etkinleştirin.`, en: `Enable port security on ${d.id} port ${p.id}.` },
              'command',
              { commandPattern: `switchport port-security` }
            );
          }

          // Routed port (no switchport)
          if (p.mode === 'routed') {
            addDeviceTask(d.id,
              { tr: `${p.id} Routed Port`, en: `${p.id} Routed Port` },
              { tr: `${d.id} cihazının ${p.id} portunu routed moda alın.`, en: `Configure ${d.id} port ${p.id} as routed port.` },
              'command',
              { commandPattern: `no switchport` }
            );
          }
        });
      }

      // VTP
      if (d.state.vtp?.mode && d.state.vtp.mode !== 'transparent') {
        addDeviceTask(d.id,
          { tr: `VTP ${d.state.vtp.mode.toUpperCase()}`, en: `VTP ${d.state.vtp.mode.toUpperCase()}` },
          { tr: `${d.id} üzerinde VTP ${d.state.vtp.mode} modunu yapılandırın.`, en: `Configure VTP ${d.state.vtp.mode} mode on ${d.id}.` },
          'command',
          { commandPattern: `vtp mode ${d.state.vtp.mode}` }
        );
      }
    });
  }

  // 6. CLI Commands from Notes
  const noteCommands = extractCliCommandsFromNotes(projectData.topology?.notes ?? []);
  noteCommands.forEach(cmd => {
    addDeviceTask('note-cmd',
      { tr: `Komut: ${cmd}`, en: `Command: ${cmd}` },
      { tr: `"${cmd}" komutunu çalıştırın.`, en: `Execute the command "${cmd}".` },
      'command',
      { commandPattern: cmd }
    );
  });

  // Smart weight balancing based on task complexity
  if (tasks.length > 0) {
    // Priority-based weight assignment
    // High priority (2x weight): routing, security, static routes, trunk
    // Medium priority (1.5x weight): VLAN, DHCP, DNS, port-security, VTP
    // Normal priority (1x weight): hostname, IP configs, connections, show commands, notes
    const highPriorityPatterns = [
      'ip route ', 'ip routing', 'router rip', 'router ospf',
      'static route', 'statik rota',
      'enable secret',
      'switchport mode trunk', 'trunk',
      'port-security', 'port security',
      'no switchport', 'routed port',
      'ip dhcp pool',
    ];
    const mediumPriorityPatterns = [
      ' vlan', 'VLAN',
      'switchport access vlan',
      'dhcp', 'DHCP',
      'dns-server', 'dns server', 'dns record', 'DNS',
      'vtp mode', 'VTP',
      'username', 'kullanıcı',
      'line con', 'line vty', 'console şifre', 'vty şifre',
      'ip host',
      'ip domain',
      'service dhcp',
      'ssh',
      'password-encryption', 'password encryption',
    ];

    let _highCount = 0, _mediumCount = 0, _normalCount = 0;

    tasks.forEach(t => {
      const text = `${t.title.tr} ${t.title.en} ${t.checkParams?.commandPattern || ''} ${t.checkParams?.configKey || ''}`;
      const isHigh = highPriorityPatterns.some(p => text.includes(p));
      const isMedium = mediumPriorityPatterns.some(p => text.includes(p));

      if (isHigh) { t.weight = 3; _highCount++; }
      else if (isMedium) { t.weight = 2; _mediumCount++; }
      else { t.weight = 1; _normalCount++; }
    });

    // Calculate total raw weight and scale to 100
    const rawTotal = tasks.reduce((sum, t) => sum + t.weight, 0);
    if (rawTotal > 0) {
      let assigned = 0;
      tasks.forEach((t, _i) => {
        const scaled = Math.round((t.weight / rawTotal) * 100);
        t.weight = scaled;
        assigned += scaled;
      });
      // Adjust remainder to reach exactly 100
      const diff = 100 - assigned;
      if (diff !== 0 && tasks.length > 0) {
        tasks[tasks.length - 1].weight += diff;
      }
      // Ensure no task has 0 weight
      tasks.forEach(t => { if (t.weight <= 0) t.weight = 1; });
      // Re-balance if needed after zero-fix
      const finalTotal = tasks.reduce((sum, t) => sum + t.weight, 0);
      if (finalTotal !== 100 && tasks.length > 0) {
        const finalDiff = 100 - finalTotal;
        tasks[tasks.length - 1].weight += finalDiff;
      }
    }
  }

  // Conversion always creates a fresh exam state. This final normalization is
  // intentionally after task generation/weighting so no source completion
  // flag or timestamp can leak into the editor, score, or exported .exam file.
  tasks = tasks.map(task => ({
    ...task,
    completed: false,
    completedAt: undefined,
  }));

  const cleanData = stripProjectConfigsForExam(projectData);

  return {
    id: `exam-custom-${Date.now()}`,
    tag: isTr ? 'ÖZEL SINAV' : 'CUSTOM EXAM',
    title: isTr ? 'Dönüştürülmüş Sınav' : 'Converted Exam',
    description: isTr ? 'Otomatik olarak bir projeden dönüştürüldü' : 'Automatically converted from a project',
    level: 'intermediate',
    isExam: true,
    isCustom: true,
    tasks,
    durationMinutes: tasks.length > 150 ? 120 : tasks.length > 100 ? 90 : tasks.length > 50 ? 60 : 30,
    difficulty: 'intermediate',
    data: cleanData as unknown as import('./exampleProjects').ExampleProject['data']
  };
}

/**
 * Strips all PC and network device configurations from a project so that
 * when an existing project is converted into an exam, students start with
 * blank devices and do not receive pre-completed points.
 */
function getDefaultExamDeviceName(type: unknown, counters: Map<string, number>): string {
  const raw = typeof type === 'string' ? type.toLowerCase() : '';
  const base = raw.includes('router')
    ? 'Router'
    : raw.includes('switch')
      ? 'Switch'
      : raw.includes('pc') || raw.includes('computer') || raw.includes('host')
        ? 'PC'
        : raw.includes('firewall')
          ? 'Firewall'
          : raw.includes('server')
            ? 'Server'
            : raw.includes('ap') || raw.includes('access')
              ? 'AP'
              : 'Device';
  const next = (counters.get(base) ?? 0) + 1;
  counters.set(base, next);
  return `${base}${next}`;
}

export function stripProjectConfigsForExam(projectData: ProjectData): ProjectData {
  const topologyNameCounters = new Map<string, number>();
  const deviceNameMap = new Map<string, string>();
  const cleanedTopologyDevices = projectData.topology?.devices?.map((d) => {
    const record = { ...(d as unknown as Record<string, unknown>) };
    const rawType = typeof record.type === 'string' ? record.type.toLowerCase() : '';
    const isPc = rawType.includes('pc') || rawType.includes('computer') || rawType.includes('host');
    if (!isPc) {
      const defaultName = getDefaultExamDeviceName(record.type, topologyNameCounters);
      if (typeof record.id === 'string') {
        deviceNameMap.set(record.id, defaultName);
      }
      record.name = defaultName;
    }
    delete record.ip;
    delete record.subnet;
    delete record.gateway;
    delete record.dns;
    delete record.ipv6;
    delete record.ipv6Prefix;
    delete record.ipv6Gateway;
    delete record.ipv6Auto;
    delete record.dhcp;
    delete record.ipConfigMode;
    delete record.vlan;
    delete record.services;
    delete record.state;
    return record as unknown as ProjectDevice;
  });

  const cleanedDevices = Array.isArray(projectData.devices)
    ? projectData.devices.map((d) => {
        const record = { ...(d as unknown as Record<string, unknown>) };
        if (typeof record.id === 'string' && deviceNameMap.has(record.id)) {
          record.name = deviceNameMap.get(record.id);
        }
        delete record.ip;
        delete record.subnet;
        delete record.gateway;
        delete record.dns;
        delete record.ipv6;
        delete record.ipv6Prefix;
        delete record.ipv6Gateway;
        delete record.ipv6Auto;
        delete record.dhcp;
        delete record.ipConfigMode;
        delete record.vlan;
        delete record.services;
        delete record.state;
        return record as unknown as ProjectDevice;
      })
    : undefined;

  return {
    ...projectData,
    devices: cleanedDevices,
    deviceOutputs: [],
    pcOutputs: [],
    pcHistories: [],
    tasks: undefined,
    steps: undefined,
    topology: projectData.topology
      ? {
          ...projectData.topology,
          devices: cleanedTopologyDevices ?? [],
        }
      : undefined,
  };
}
