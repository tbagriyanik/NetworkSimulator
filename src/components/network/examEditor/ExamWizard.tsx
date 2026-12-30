'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronRight, X, Monitor, LayoutGrid, Share2, Zap, FastForward } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import type { ExamProject } from '@/lib/network/examMode';
import type { ProjectData } from '@/lib/network/examTypes';
import { getConsoleOnlyPcIds, getExamWizardCandidates } from '@/lib/network/examWizardCandidates';
import { buildExamFromSelection, getCandidatePasswordFieldKind } from '@/lib/network/examWizard';

interface ExamWizardProps {
  projectData: unknown;
  language: 'tr' | 'en';
  isOpen: boolean;
  onClose: () => void;
  onFinish: (exam: ExamProject) => void;
}

const GROUP_LABELS: Record<string, { tr: string; en: string; icon: React.ReactNode }> = {
  pc: { tr: 'Bilgisayarlar (PC)', en: 'PCs', icon: <Monitor className="w-4 h-4" /> },
  switch: { tr: 'Switchler (SW)', en: 'Switches (SW)', icon: <LayoutGrid className="w-4 h-4" /> },
  router: { tr: 'Routerlar', en: 'Routers', icon: <Share2 className="w-4 h-4" /> },
};

const GROUP_ORDER: string[] = ['pc', 'switch', 'router'];

function isDefaultSwitchRouterTask(candidate: ReturnType<typeof getExamWizardCandidates>[number]): boolean {
  if (candidate.deviceType !== 'switch' && candidate.deviceType !== 'router') return false;
  const configKey = candidate.checkParams?.configKey;
  const configValue = candidate.checkParams?.configValue;

  // These are the zero-device defaults and should not be offered as selected
  // exam work unless the project contains a real deviation from them.
  if (configKey?.endsWith('.nativeVlan') && configValue === 1) return true;
  if (configKey?.endsWith('.allowedVlans')) {
    const vlans = Array.isArray(configValue) ? configValue : [];
    if (vlans.length === 1 && Number(vlans[0]) === 1) return true;
  }
  return false;
}

const CATEGORY_LABELS: Record<string, { tr: string; en: string }> = {
  hostname: { tr: 'Hostname', en: 'Hostname' },
  ip: { tr: 'IP Yapılandırması', en: 'IP Configuration' },
  connection: { tr: 'Fiziksel Bağlantı', en: 'Physical Connection' },
  vlan: { tr: 'VLAN', en: 'VLAN' },
  interface: { tr: 'Arayüz IP', en: 'Interface IP' },
  wifi: { tr: 'Kablos Ağ (WLAN)', en: 'Wireless (WLAN)' },
  dhcp: { tr: 'DHCP Havuzu', en: 'DHCP Pool' },
  service: { tr: 'Servis', en: 'Service' },
  security: { tr: 'Güvenlik', en: 'Security' },
  routing: { tr: 'Yönlendirme', en: 'Routing' },
  'static-route': { tr: 'Statik Rota', en: 'Static Route' },
  port: { tr: 'Port Ayarı', en: 'Port Setting' },
  command: { tr: 'Komut', en: 'Command' },
};

export function ExamWizard({ projectData, language, isOpen, onClose, onFinish }: ExamWizardProps) {
  const isTr = language === 'tr';

  const [candidates, setCandidates] = useState<ReturnType<typeof getExamWizardCandidates>>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [passwordOverrides, setPasswordOverrides] = useState<Record<string, string>>({});
  const [deviceIndex, setDeviceIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const all = getExamWizardCandidates(projectData as ProjectData, language);
    setCandidates(all);
    const consoleOnlyPcIds = getConsoleOnlyPcIds(projectData as ProjectData);
    // HTTP is an optional PC service. It is shown in the wizard when present,
    // but must not be enabled by default (including its content fields).
    setSelectedIds(new Set(
      all
        .filter((candidate) => {
          // PC HTTP/content is optional. Switch/router candidates are built
          // only from meaningful project settings, with known zero-device
          // defaults explicitly excluded here.
          if (candidate.deviceType === 'pc' && candidate.category === 'service' && candidate.checkParams?.configKey?.startsWith('services.http')) return false;
          if (consoleOnlyPcIds.has(candidate.deviceId) && (
            candidate.checkParams?.configKey === `pc.${candidate.deviceId}.ip` ||
            candidate.checkParams?.configKey === `pc.${candidate.deviceId}.ipConfigMode`
          )) return false;
          // A DHCP-configured PC must not also start with its static IP task
          // selected. The task remains visible so it can be chosen manually.
          if (candidate.deviceType === 'pc' && candidate.checkParams?.configKey === `pc.${candidate.deviceId}.ip`) {
            const modeTask = all.find(
              (other) => other.deviceId === candidate.deviceId && other.checkParams?.configKey === `pc.${candidate.deviceId}.ipConfigMode`
            );
            if (modeTask?.checkParams?.configValue === 'dhcp') return false;
          }
          return !isDefaultSwitchRouterTask(candidate);
        })
        .map((c) => c.id)
    ));
    setPasswordOverrides({});
    setDeviceIndex(0);
  }, [isOpen, projectData, language]);

  const byDevice = useMemo(() => {
    const map = new Map<string, ReturnType<typeof getExamWizardCandidates>>();
    candidates.forEach((c) => {
      const list = map.get(c.deviceId) ?? [];
      list.push(c);
      map.set(c.deviceId, list);
    });
    return map;
  }, [candidates]);

  const deviceOrder = useMemo(() => {
    const seen = new Set<string>();
    const order: string[] = [];
    GROUP_ORDER.forEach((group) => {
      candidates
        .filter((c) => c.deviceType === group)
        .forEach((c) => {
          if (!seen.has(c.deviceId)) {
            seen.add(c.deviceId);
            order.push(c.deviceId);
          }
        });
    });
    return order;
  }, [candidates]);

  const total = candidates.length;
  const selectedCount = selectedIds.size;
  const currentDeviceId = deviceOrder[deviceIndex];
  const currentDeviceCandidates = currentDeviceId ? (byDevice.get(currentDeviceId) ?? []) : [];
  const isLast = deviceIndex >= deviceOrder.length - 1;
  const isFirst = deviceIndex === 0;

  const toggleCandidate = useCallback((id: string) => {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedIds(next);
  }, [selectedIds]);

  const toggleDeviceAll = useCallback(() => {
    const allSelected = currentDeviceCandidates.every((c) => selectedIds.has(c.id));
    const next = new Set(selectedIds);
    currentDeviceCandidates.forEach((c) => (allSelected ? next.delete(c.id) : next.add(c.id)));
    setSelectedIds(next);
  }, [currentDeviceCandidates, selectedIds]);

  const isDeviceFullySelected = currentDeviceCandidates.length > 0 && currentDeviceCandidates.every((c) => selectedIds.has(c.id));

  const goNext = useCallback(() => {
    if (deviceIndex < deviceOrder.length - 1) setDeviceIndex((i) => i + 1);
  }, [deviceIndex, deviceOrder.length]);

  const goPrev = useCallback(() => {
    if (deviceIndex > 0) setDeviceIndex((i) => i - 1);
  }, [deviceIndex]);

  const jumpToDevice = useCallback((deviceId: string) => {
    const idx = deviceOrder.indexOf(deviceId);
    if (idx >= 0) {
      setDeviceIndex(idx);
    }
  }, [deviceOrder]);

  const handleFinish = useCallback(() => {
    if (selectedCount === 0) return;
    const exam = buildExamFromSelection(projectData as ProjectData, Array.from(selectedIds), candidates, language, passwordOverrides);
    onFinish(exam);
  }, [selectedCount, projectData, selectedIds, candidates, language, passwordOverrides, onFinish]);

  const handleSkipAll = useCallback(() => {
    setSelectedIds(new Set(candidates.map((c) => c.id)));
    handleFinish();
  }, [candidates, handleFinish]);

  if (!isOpen) return null;

  const progress = deviceOrder.length > 0 ? Math.round(((deviceIndex + 1) / deviceOrder.length) * 100) : 100;

  const jumpItems = GROUP_ORDER.flatMap((group) => {
    const devicesInGroup = deviceOrder.filter((id) => {
      const c = candidates.find((x) => x.deviceId === id);
      return c && c.deviceType === group;
    });
    if (devicesInGroup.length === 0) return null;
    return (
      <SelectGroup key={group}>
        <SelectLabel>
          {isTr ? GROUP_LABELS[group].tr : GROUP_LABELS[group].en}
        </SelectLabel>
        {devicesInGroup.map((id) => {
          const c = candidates.find((x) => x.deviceId === id);
          const selCount = (byDevice.get(id) ?? []).filter((x) => selectedIds.has(x.id)).length;
          return (
            <SelectItem key={id} value={id} onSelect={() => jumpToDevice(id)}>
              {c?.deviceLabel || id} ({selCount}/{(byDevice.get(id) ?? []).length})
            </SelectItem>
          );
        })}
      </SelectGroup>
    );
  });

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="absolute inset-0 bg-secondary-950/60 backdrop-blur-sm" />
      <div className="relative w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden rounded-2xl border transition-all duration-200 shadow-2xl animate-in zoom-in-95 bg-secondary-900 border-secondary-800 text-white">
        <div className="shrink-0 px-4 py-3 border-b border-secondary-800 bg-secondary-900/90 flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-1.5 rounded-lg bg-accent-500/15 text-accent-400 border border-accent-500/30">
              <Zap className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="font-bold">{isTr ? 'Sınav Sihirbazı' : 'Exam Wizard'}</h3>
              <div className="text-[10px] font-mono opacity-50 leading-none mt-0.5 truncate">
                {isTr ? 'JSON projesinden sınav görevleri seçin' : 'Select exam tasks from a JSON project'}
              </div>
            </div>
          </div>
          <button type="button" onClick={onClose} className="w-7 h-7 rounded-lg hover:bg-secondary-800 text-secondary-400 hover:text-white transition-colors" title="Kapat (ESC)">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain custom-scrollbar p-4 space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="opacity-70">
                {isTr ? 'Cihaz' : 'Device'} {deviceIndex + 1} / {deviceOrder.length}
              </span>
              <span className="font-mono font-bold text-accent-400">{selectedCount} / {total} {isTr ? 'görev seçili' : 'tasks selected'}</span>
            </div>
            <div className="w-full bg-secondary-800/40 rounded-full h-1.5">
              <div className="bg-accent-500 h-1.5 rounded-full" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <Separator className="border-secondary-800" />

          {/* Quick jump dropdown grouped by device type */}
          <div className="flex items-center gap-2 border border-secondary-800/60 rounded-xl bg-secondary-950/40 p-2">
            <Label className="text-[10px] font-bold uppercase tracking-wider opacity-60 shrink-0">
              {isTr ? 'Hızlı Geçiş' : 'Quick Jump'}
            </Label>
            <Select
              value={currentDeviceId || ''}
              onValueChange={jumpToDevice}
            >
              <SelectTrigger className="w-full text-xs bg-secondary-950 border-secondary-700 text-secondary-200">
                <SelectValue placeholder={isTr ? 'Cihaz seçin' : 'Select device'} />
              </SelectTrigger>
              <SelectContent className="w-[220px]">
                {jumpItems.filter(Boolean)}
              </SelectContent>
            </Select>
          </div>

          {deviceOrder.length > 0 ? (
            <section className="space-y-3">
              <div className="flex items-center gap-2 border-b border-secondary-800 pb-2">
                {GROUP_LABELS[currentDeviceCandidates[0]?.deviceType || 'pc'].icon}
                <span className="text-xs font-bold uppercase tracking-wider opacity-70">
                  {currentDeviceCandidates[0]?.deviceLabel || currentDeviceId}
                </span>
              </div>
              <div className="grid gap-2">
                <div className="flex items-center gap-2 mb-1.5 cursor-pointer select-none" onClick={toggleDeviceAll}>
                  <input
                    type="checkbox"
                    checked={isDeviceFullySelected}
                    onChange={toggleDeviceAll}
                    className="w-3.5 h-3.5 rounded border-secondary-600 bg-secondary-950 text-accent-500 focus:ring-accent-500"
                  />
                  <span className="text-xs font-bold flex items-center gap-1.5 opacity-90">
                    {isTr ? 'Tümünü işaretle' : 'Select all'}
                  </span>
                  <span className="text-xs opacity-50">
                    {currentDeviceCandidates.filter((c) => selectedIds.has(c.id)).length}/{currentDeviceCandidates.length}
                  </span>
                </div>
                <div className="grid gap-1">
                  {currentDeviceCandidates.map((c) => {
                    const cat = CATEGORY_LABELS[c.category];
                    const isSelected = selectedIds.has(c.id);
                    const passwordFieldKind = getCandidatePasswordFieldKind(c);
                    return (
                      <div key={c.id} className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-2">
                        <div className="flex items-start gap-2 min-w-0 flex-1">
                          <input
                            type="checkbox"
                            id={`wizard-${c.id}`}
                            checked={isSelected}
                            onChange={() => toggleCandidate(c.id)}
                            className="mt-1 w-3.5 h-3.5 rounded border-secondary-600 bg-secondary-950 text-accent-500 focus:ring-accent-500 shrink-0"
                          />
                          <div className="text-sm leading-snug min-w-0">
                            <label htmlFor={`wizard-${c.id}`} className={`cursor-pointer select-none ${isSelected ? 'text-accent-300 font-bold' : 'text-secondary-300'}`}>
                              {c.title[isTr ? 'tr' : 'en']}
                            </label>
                            <p className="text-[10px] leading-tight mt-0.5 opacity-60 break-all">
                              {c.description[isTr ? 'tr' : 'en']}
                            </p>
                            <span className="text-[10px] font-mono opacity-40 mt-0.5 block">
                              {cat ? (isTr ? cat.tr : cat.en) : c.category} · {c.weight} puan
                            </span>
                          </div>
                        </div>
                        {passwordFieldKind && (
                          <div className="w-full sm:w-44 pl-5 sm:pl-0 shrink-0">
                            <input
                              type="text"
                              value={passwordOverrides[c.id] ?? ''}
                              onChange={(e) => setPasswordOverrides((prev) => ({ ...prev, [c.id]: e.target.value }))}
                              placeholder={isTr ? 'Düz metin parola' : 'Plaintext password'}
                              aria-label={isTr ? `${c.title.tr} parolası` : `${c.title.en} password`}
                              className="w-full px-2 py-1 text-xs rounded-md border border-secondary-700 bg-secondary-950 text-secondary-100 placeholder:text-secondary-500 focus:outline-none focus:ring-1 focus:ring-accent-500"
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          ) : (
            <div className="text-center py-10 opacity-60 text-sm">
              {isTr ? 'Bu projede sınav görevi bulunamadı.' : 'No exam tasks found in this project.'}
            </div>
          )}
        </div>

        <div className="shrink-0 px-4 py-3 border-t border-secondary-800 bg-secondary-950/40 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleSkipAll}
            className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded bg-accent-500/10 text-accent-400 border border-accent-500/30 hover:bg-accent-500/20 transition-colors"
          >
            <FastForward className="w-3 h-3" />
            <span>{isTr ? 'Sihirbazı Geç, Tümünü Ekle' : 'Skip Wizard, Add All'}</span>
          </button>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={goPrev} disabled={isFirst}>
              {isTr ? 'Önceki cihaz' : 'Previous device'}
            </Button>
            <Button
              size="sm"
              onClick={isLast ? handleFinish : goNext}
              disabled={selectedCount === 0 && isLast}
              className="bg-gradient-to-r from-accent-500 to-primary-500 hover:from-accent-400 hover:to-primary-400 disabled:opacity-50"
            >
              {isLast
                ? (isTr ? 'Sınavı Oluştur ve Başlat' : 'Create and Start Exam')
                : (isTr ? 'Sonraki Cihaz' : 'Next Device')}
              <ChevronRight className="ml-1 w-3 h-3" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
