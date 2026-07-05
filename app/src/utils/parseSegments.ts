import type { Segment } from '../types';

export function parseSegments(content: string): Segment[] {
  const parts = content.split(/```(\w*)\n([\s\S]*?)```/g);
  const segments: Segment[] = [];
  for (let i = 0; i < parts.length; i += 3) {
    const text = parts[i];
    if (text && text.trim().length > 0) {
      segments.push({ isText: true, isCode: false, content: text.trim() });
    }
    const lang = parts[i + 1];
    const code = parts[i + 2];
    if (code !== undefined) {
      segments.push({ isText: false, isCode: true, lang: lang || 'code', content: code.replace(/\n$/, '') });
    }
  }
  if (segments.length === 0) segments.push({ isText: true, isCode: false, content });
  return segments;
}

const ATTACHMENT_ICON: Record<string, string> = { image: '🖼️', pdf: '📄', doc: '📝', default: '📎' };

export function iconForFile(name: string): string {
  const ext = (name.split('.').pop() || '').toLowerCase();
  if (['png', 'jpg', 'jpeg', 'gif', 'webp'].includes(ext)) return ATTACHMENT_ICON.image;
  if (ext === 'pdf') return ATTACHMENT_ICON.pdf;
  if (['doc', 'docx', 'txt', 'md'].includes(ext)) return ATTACHMENT_ICON.doc;
  return ATTACHMENT_ICON.default;
}
