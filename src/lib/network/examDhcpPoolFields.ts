export interface DhcpPoolFieldTask {
  /** Pool property name, e.g. "startIp". */
  field: string;
  label: { tr: string; en: string };
  /**
   * Partial pool object used as configValue. It always includes `poolName`
   * (when present) so the verifier matches the field on the correct pool.
   */
  configValue: Record<string, unknown>;
}

const DHCP_POOL_FIELD_ORDER: Array<{ field: string; label: { tr: string; en: string } }> = [
  { field: 'poolName', label: { tr: 'Havuz Adı', en: 'Pool Name' } },
  { field: 'startIp', label: { tr: 'Başlangıç IP\'si', en: 'Start IP' } },
  { field: 'endIp', label: { tr: 'Bitiş IP\'si', en: 'End IP' } },
  { field: 'subnetMask', label: { tr: 'Alt Ağ Maskesi', en: 'Subnet Mask' } },
  { field: 'maxUsers', label: { tr: 'Maksimum Kullanıcı', en: 'Max Users' } },
  { field: 'defaultGateway', label: { tr: 'Varsayılan Ağ Geçidi', en: 'Default Gateway' } },
  { field: 'dnsServer', label: { tr: 'DNS Sunucusu', en: 'DNS Server' } },
];

/**
 * Expands a `services.dhcp.pools[]` entry into one gradable task per
 * configured field instead of a single whole-object task.
 */
export function getDhcpServicePoolFieldTasks(pool: Record<string, unknown>): DhcpPoolFieldTask[] {
  const poolName = pool.poolName ?? pool.name;
  const tasks: DhcpPoolFieldTask[] = [];
  for (const { field, label } of DHCP_POOL_FIELD_ORDER) {
    const value = pool[field];
    if (value === undefined || value === null) continue;
    tasks.push({
      field,
      label,
      configValue: {
        ...(poolName !== undefined && poolName !== null ? { poolName } : {}),
        [field]: value,
      },
    });
  }
  return tasks;
}

const CLI_DHCP_POOL_FIELD_ORDER: Array<{ field: string; label: { tr: string; en: string } }> = [
  { field: 'network', label: { tr: 'Ağ', en: 'Network' } },
  { field: 'subnetMask', label: { tr: 'Alt Ağ Maskesi', en: 'Subnet Mask' } },
  { field: 'defaultRouter', label: { tr: 'Varsayılan Yönlendirici', en: 'Default Router' } },
  { field: 'dnsServer', label: { tr: 'DNS Sunucusu', en: 'DNS Server' } },
  { field: 'leaseTime', label: { tr: 'Kira Süresi', en: 'Lease Time' } },
  { field: 'domainName', label: { tr: 'Alan Adı', en: 'Domain Name' } },
];

/**
 * Returns the configured fields of a CLI-style `ip dhcp pool` entry
 * (state.dhcpPools) so each one can become its own exam task.
 */
export function getCliDhcpPoolFields(pool: Record<string, unknown>): Array<{ field: string; label: { tr: string; en: string }; value: unknown }> {
  const fields: Array<{ field: string; label: { tr: string; en: string }; value: unknown }> = [];
  for (const { field, label } of CLI_DHCP_POOL_FIELD_ORDER) {
    const value = pool[field];
    if (value === undefined || value === null) continue;
    fields.push({ field, label, value });
  }
  return fields;
}
