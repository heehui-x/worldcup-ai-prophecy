import html2canvas from 'html2canvas';

export async function capturePosterElement(element: HTMLElement): Promise<HTMLCanvasElement> {
  return html2canvas(element, {
    backgroundColor: '#070b14',
    scale: Math.min(window.devicePixelRatio || 2, 3),
    useCORS: true,
    allowTaint: false,
    logging: false,
  });
}

export async function posterToBlob(element: HTMLElement): Promise<Blob> {
  const canvas = await capturePosterElement(element);
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Failed to export poster image'));
    }, 'image/png', 1);
  });
}

export async function posterToDataUrl(element: HTMLElement): Promise<string> {
  const canvas = await capturePosterElement(element);
  return canvas.toDataURL('image/png');
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export async function copyPosterImage(element: HTMLElement): Promise<void> {
  const blob = await posterToBlob(element);
  if (!navigator.clipboard || typeof ClipboardItem === 'undefined') {
    throw new Error('Clipboard API not supported');
  }
  await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
}

export async function nativeSharePoster(
  element: HTMLElement,
  title: string,
  text: string,
): Promise<boolean> {
  if (!navigator.share) return false;
  const blob = await posterToBlob(element);
  const file = new File([blob], 'worldcup-bet-pact.png', { type: 'image/png' });
  const payload: ShareData = { title, text, files: [file] };
  if (navigator.canShare && !navigator.canShare(payload)) {
    await navigator.share({ title, text, url: window.location.href });
    return true;
  }
  await navigator.share(payload);
  return true;
}

export function openShareUrl(url: string): void {
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function buildShareText(title: string, text: string): string {
  return `${title}\n${text}\n${window.location.href}`;
}
