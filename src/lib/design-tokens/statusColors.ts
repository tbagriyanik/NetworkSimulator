/**
 * Merkezi cihaz ve arayüz durum renk token'ları (Açık/Koyu tema uyumlu, hardcoded renk içermez).
 *
 * - running (Yeşil): çalışıyor / aktif
 * - warning (Sarı): eksik yapılandırma / dikkat
 * - error   (Kırmızı): hata / kapalı / kesinti
 * - info    (Mavi): bilgi / seçili / bekliyor
 */
export type StatusKind = 'running' | 'warning' | 'error' | 'info';

export interface StatusColorTokens {
  dot: string;
  badge: string;
  border: string;
  text: string;
}

export const STATUS_COLORS: Record<StatusKind, StatusColorTokens> = {
  running: {
    dot: 'bg-success-500',
    badge: 'bg-success-100 text-success-800 border-success-300 dark:bg-success-950/50 dark:text-success-300 dark:border-success-700/50',
    border: 'border-success-500/60 dark:border-success-500/40',
    text: 'text-success-700 dark:text-success-300',
  },
  warning: {
    dot: 'bg-warning-500',
    badge: 'bg-warning-100 text-warning-800 border-warning-300 dark:bg-warning-950/50 dark:text-warning-300 dark:border-warning-700/50',
    border: 'border-warning-500/60 dark:border-warning-500/40',
    text: 'text-warning-700 dark:text-warning-300',
  },
  error: {
    dot: 'bg-error-500',
    badge: 'bg-error-100 text-error-800 border-error-300 dark:bg-error-950/50 dark:text-error-300 dark:border-error-700/50',
    border: 'border-error-500/60 dark:border-error-500/40',
    text: 'text-error-700 dark:text-error-300',
  },
  info: {
    dot: 'bg-primary-500',
    badge: 'bg-primary-100 text-primary-800 border-primary-300 dark:bg-primary-950/50 dark:text-primary-300 dark:border-primary-700/50',
    border: 'border-primary-500/60 dark:border-primary-500/40',
    text: 'text-primary-700 dark:text-primary-300',
  },
};

export function getStatusLabel(status: StatusKind, language: 'tr' | 'en' = 'tr'): string {
  const labels: Record<StatusKind, { tr: string; en: string }> = {
    running: { tr: 'Çalışıyor', en: 'Running' },
    warning: { tr: 'Eksik Yapılandırma', en: 'Incomplete Config' },
    error: { tr: 'Hata', en: 'Error' },
    info: { tr: 'Bilgi', en: 'Info' },
  };
  return labels[status][language];
}

/**
 * Temel cihaz durumunu semantik renk sınıfına eşler.
 */
export function getDeviceStatusKind(params: {
  hasError?: boolean;
  hasIp?: boolean;
  isActive?: boolean;
}): StatusKind {
  if (params.hasError) return 'error';
  if (params.isActive && params.hasIp !== false) return 'running';
  if (params.hasIp === false) return 'warning';
  return 'info';
}
