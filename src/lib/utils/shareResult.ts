/**
 * Paylaşılabilir proje veya sınav sonucu paylaşım yardımcısı.
 * Mobilde / destekleyen tarayıcılarda native Web Share API kullanır,
 * diğer durumlarda panoya kopyalar.
 */
export interface SharePayload {
  title: string;
  text: string;
  url?: string;
}

export type ShareOutcome = 'shared' | 'copied' | 'cancelled' | 'failed';

export async function shareResult(payload: SharePayload): Promise<ShareOutcome> {
  if (typeof window === 'undefined') return 'failed';

  const shareUrl = payload.url ?? window.location.href;

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: payload.title,
        text: payload.text,
        url: shareUrl,
      });
      return 'shared';
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return 'cancelled';
      }
      // Fall through to clipboard fallback
    }
  }

  const fallbackText = [payload.title, payload.text, shareUrl].filter(Boolean).join('\n');
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(fallbackText);
      return 'copied';
    } catch {
      return 'failed';
    }
  }

  return 'failed';
}
