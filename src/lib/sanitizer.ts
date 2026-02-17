export interface SanitizeOptions {
  allowedTags?: string[];
  allowedAttributes?: Record<string, string[]>;
  removeEmptyTags?: boolean;
  stripComments?: boolean;
}

const DEFAULT_ALLOWED_TAGS = [
  'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'strong', 'em', 'b', 'i', 'u', 's',
  'a', 'img', 'br', 'hr',
  'ul', 'ol', 'li',
  'table', 'thead', 'tbody', 'tr', 'td', 'th',
  'div', 'span', 'section', 'article', 'aside',
  'blockquote', 'code', 'pre'
];

const DEFAULT_ALLOWED_ATTRIBUTES = {
  'a': ['href', 'title', 'target'],
  'img': ['src', 'alt', 'title', 'width', 'height', 'loading'],
  'p': ['class', 'id'],
  'div': ['class', 'id'],
  'span': ['class', 'id'],
  'table': ['class', 'id'],
  'td': ['class', 'id', 'colspan', 'rowspan'],
  'th': ['class', 'id', 'colspan', 'rowspan']
};

const DANGEROUS_PATTERNS = [
  /javascript:/gi,
  /data:/gi,
  /vbscript:/gi,
  /on\w+\s*=/gi,
  /<script\b[^>]*>([\s\S]*?)<\/script>/gim,
  /<iframe\b[^>]*>([\s\S]*?)<\/iframe>/gim,
  /<object\b[^>]*>([\s\S]*?)<\/object>/gim,
  /<embed\b[^>]*>([\s\S]*?)<\/embed>/gim
];

export function sanitizeHtml(
  html: string,
  options: SanitizeOptions = {}
): string {
  if (!html || typeof html !== 'string') {
    return '';
  }

  const {
    allowedTags = DEFAULT_ALLOWED_TAGS,
    allowedAttributes = DEFAULT_ALLOWED_ATTRIBUTES,
    removeEmptyTags = true,
    stripComments = true
  } = options;

  let sanitized = html;

  if (stripComments) {
    sanitized = sanitized.replace(/<!--[\s\S]*?-->/g, '');
  }

  sanitized = sanitized.replace(/<\?[\s\S]*?\?>/g, '');

  DANGEROUS_PATTERNS.forEach(pattern => {
    sanitized = sanitized.replace(pattern, '');
  });

  sanitized = sanitized.replace(/&nbsp;/gi, ' ');

  if (removeEmptyTags) {
    sanitized = sanitized.replace(/<([a-z]+)[^>]*>\s*<\/\1>/gi, '');
  }

  return sanitized.trim();
}

export function sanitizeUrl(url: string): string {
  if (!url || typeof url !== 'string') {
    return '';
  }

  try {
    const parsed = new URL(url, 'http://example.com');

    if (parsed.protocol === 'javascript:' || 
        parsed.protocol === 'data:' || 
        parsed.protocol === 'vbscript:') {
      return '';
    }

    return url;
  } catch {
    return '';
  }
}

export function sanitizeText(text: string): string {
  if (!text || typeof text !== 'string') {
    return '';
  }

  return text
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

export function validateInput(input: unknown, type: 'string' | 'number' | 'email' | 'url'): boolean {
  if (input === null || input === undefined) {
    return false;
  }

  switch (type) {
    case 'string':
      return typeof input === 'string' && input.length > 0;
    
    case 'number':
      return typeof input === 'number' && !isNaN(input);
    
    case 'email':
      if (typeof input !== 'string') return false;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(input);
    
    case 'url':
      if (typeof input !== 'string') return false;
      try {
        new URL(input);
        return true;
      } catch {
        return false;
      }
    
    default:
      return false;
  }
}

export function escapeHtml(text: string): string {
  if (!text || typeof text !== 'string') {
    return '';
  }

  const htmlEscapes: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
    '/': '&#47;'
  };

  return text.replace(/[&<>"'/]/g, char => htmlEscapes[char]);
}
