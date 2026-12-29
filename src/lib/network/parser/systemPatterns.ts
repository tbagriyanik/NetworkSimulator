import type { CommandPattern } from './commandPatterns.types';
import { systemPatternsSaveAndBasic } from './systemPatternsSaveAndBasic';
import { systemPatternsAclAndQos } from './systemPatternsAclAndQos';
import { systemPatternsDhcpWirelessNatShow } from './systemPatternsDhcpWirelessNatShow';
import { controlPlanePatterns } from './controlPlanePatterns';

export const systemPatterns: Record<string, CommandPattern> = Object.assign(
  {},
  systemPatternsSaveAndBasic,
  systemPatternsAclAndQos,
  systemPatternsDhcpWirelessNatShow,
  // NETCONF / MQTT / CoAP control-plane ingress. Keep this table last: its
  // longer commands must not be shadowed by shorter config patterns.
  controlPlanePatterns,
);
