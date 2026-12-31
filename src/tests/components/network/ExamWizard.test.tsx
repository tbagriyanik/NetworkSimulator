// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { ExamWizard } from '@/components/network/examEditor/ExamWizard';
import type { ExamProject } from '@/lib/network/examMode';
import type { ExamWizardCandidate } from '@/lib/network/examWizardCandidates';

const mockGetExamWizardCandidates = vi.fn<() => ExamWizardCandidate[]>();
const mockGetConsoleOnlyPcIds = vi.fn<() => Set<string>>();
const mockBuildExamFromSelection = vi.fn<() => ExamProject>();
const mockGetCandidatePasswordFieldKind = vi.fn<() => string | null>();

vi.mock('@/lib/network/examWizardCandidates', () => ({
  getExamWizardCandidates: (...args: unknown[]) => mockGetExamWizardCandidates(...(args as [])),
  getConsoleOnlyPcIds: (...args: unknown[]) => mockGetConsoleOnlyPcIds(...(args as [])),
}));

vi.mock('@/lib/network/examWizard', () => ({
  buildExamFromSelection: (...args: unknown[]) => mockBuildExamFromSelection(...(args as [])),
  getCandidatePasswordFieldKind: (...args: unknown[]) => mockGetCandidatePasswordFieldKind(...(args as [])),
}));

const sampleCandidates: ExamWizardCandidate[] = [
  {
    id: 'pc1-ip-mode',
    deviceId: 'pc1',
    deviceLabel: 'PC-1',
    deviceType: 'pc',
    category: 'ip',
    title: { tr: 'IP Modu (DHCP)', en: 'IP Mode (DHCP)' },
    description: { tr: 'DHCP etkin', en: 'DHCP enabled' },
    weight: 5,
    checkType: 'config',
    checkParams: { configKey: 'pc.pc1.ipConfigMode', configValue: 'dhcp' },
  },
  {
    id: 'pc1-ip',
    deviceId: 'pc1',
    deviceLabel: 'PC-1',
    deviceType: 'pc',
    category: 'ip',
    title: { tr: 'Statik IP', en: 'Static IP' },
    description: { tr: '192.168.1.10', en: '192.168.1.10' },
    weight: 10,
    checkType: 'config',
    checkParams: { configKey: 'pc.pc1.ip', configValue: '192.168.1.10' },
  },
  {
    id: 'pc1-http',
    deviceId: 'pc1',
    deviceLabel: 'PC-1',
    deviceType: 'pc',
    category: 'service',
    title: { tr: 'HTTP Servisi', en: 'HTTP Service' },
    description: { tr: 'HTTP açık', en: 'HTTP enabled' },
    weight: 5,
    checkType: 'config',
    checkParams: { configKey: 'services.http.enabled', configValue: true },
  },
  {
    id: 'sw1-hostname',
    deviceId: 'sw1',
    deviceLabel: 'SW-1',
    deviceType: 'switch',
    category: 'hostname',
    title: { tr: 'Hostname SW-1', en: 'Hostname SW-1' },
    description: { tr: 'Switch adı SW-1 olmalı', en: 'Switch name should be SW-1' },
    weight: 5,
    checkType: 'config',
    checkParams: { configKey: 'hostname', configValue: 'SW-1' },
  },
  {
    id: 'sw1-native-vlan',
    deviceId: 'sw1',
    deviceLabel: 'SW-1',
    deviceType: 'switch',
    category: 'vlan',
    title: { tr: 'Native VLAN 1', en: 'Native VLAN 1' },
    description: { tr: 'Varsayılan native VLAN', en: 'Default native VLAN' },
    weight: 5,
    checkType: 'config',
    checkParams: { configKey: 'ports.fa0/1.nativeVlan', configValue: 1 },
  },
];

const fakeExam = { id: 'exam-1', title: 'Test Exam', tasks: [] } as unknown as ExamProject;

describe('ExamWizard', () => {
  beforeEach(() => {
    mockGetExamWizardCandidates.mockReturnValue(sampleCandidates);
    mockGetConsoleOnlyPcIds.mockReturnValue(new Set());
    mockBuildExamFromSelection.mockReturnValue(fakeExam);
    mockGetCandidatePasswordFieldKind.mockReturnValue(null);
  });

  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it('returns null when closed', () => {
    const { container } = render(
      <ExamWizard
        projectData={{}}
        language="tr"
        isOpen={false}
        onClose={vi.fn()}
        onFinish={vi.fn()}
      />
    );
    expect(container.firstChild).toBeNull();
  });

  it('shows empty state when project has no candidates', () => {
    mockGetExamWizardCandidates.mockReturnValue([]);
    render(
      <ExamWizard
        projectData={{}}
        language="en"
        isOpen={true}
        onClose={vi.fn()}
        onFinish={vi.fn()}
      />
    );
    expect(screen.getByText('No exam tasks found in this project.')).toBeTruthy();
  });

  it('applies default selection rules for optional HTTP, DHCP static IP, and default switch tasks', () => {
    render(
      <ExamWizard
        projectData={{}}
        language="tr"
        isOpen={true}
        onClose={vi.fn()}
        onFinish={vi.fn()}
      />
    );

    // 5 total candidates; only pc1-ip-mode and sw1-hostname are selected by default
    expect(screen.getByText('2 / 5 görev seçili')).toBeTruthy();
    expect(screen.getByText('Cihaz 1 / 2')).toBeTruthy();

    const ipModeCheckbox = screen.getByLabelText('IP Modu (DHCP)') as HTMLInputElement;
    const staticIpCheckbox = screen.getByLabelText('Statik IP') as HTMLInputElement;
    const httpCheckbox = screen.getByLabelText('HTTP Servisi') as HTMLInputElement;

    expect(ipModeCheckbox.checked).toBe(true);
    expect(staticIpCheckbox.checked).toBe(false);
    expect(httpCheckbox.checked).toBe(false);
  });

  it('toggles individual tasks and navigates between devices', () => {
    render(
      <ExamWizard
        projectData={{}}
        language="en"
        isOpen={true}
        onClose={vi.fn()}
        onFinish={vi.fn()}
      />
    );

    const staticIpCheckbox = screen.getByLabelText('Static IP') as HTMLInputElement;
    fireEvent.click(staticIpCheckbox);
    expect(staticIpCheckbox.checked).toBe(true);
    expect(screen.getByText('3 / 5 tasks selected')).toBeTruthy();

    const prevButton = screen.getByRole('button', { name: 'Previous device' }) as HTMLButtonElement;
    const nextButton = screen.getByRole('button', { name: 'Next Device' });
    expect(prevButton.disabled).toBe(true);

    fireEvent.click(nextButton);
    expect(screen.getByText('Device 2 / 2')).toBeTruthy();
    expect((screen.getByLabelText('Hostname SW-1') as HTMLInputElement).checked).toBe(true);
    expect((screen.getByLabelText('Native VLAN 1') as HTMLInputElement).checked).toBe(false);
  });

  it('calls buildExamFromSelection and onFinish when creating the exam', () => {
    const onFinish = vi.fn();
    render(
      <ExamWizard
        projectData={{ name: 'lab' }}
        language="tr"
        isOpen={true}
        onClose={vi.fn()}
        onFinish={onFinish}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Sonraki Cihaz' }));
    fireEvent.click(screen.getByRole('button', { name: 'Sınavı Oluştur ve Başlat' }));

    expect(mockBuildExamFromSelection).toHaveBeenCalledTimes(1);
    expect(onFinish).toHaveBeenCalledWith(fakeExam);
  });

  it('calls onClose when close button is clicked', () => {
    const onClose = vi.fn();
    render(
      <ExamWizard
        projectData={{}}
        language="tr"
        isOpen={true}
        onClose={onClose}
        onFinish={vi.fn()}
      />
    );

    fireEvent.click(screen.getByTitle('Kapat (ESC)'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
