const KEY_TRANSLATIONS: Record<string, string> = {
  '设计压力': 'Design Pressure',
  '真空度': 'Vacuum Level',
  '日蒸发率': 'Daily Evaporation Rate',
  '材质': 'Material',
  '工作压力': 'Working Pressure',
  '容积': 'Capacity',
  '规格': 'Specification',
  '型号': 'Model',
  '介质': 'Medium',
  '绝热方式': 'Insulation Method',
  '充装率': 'Filling Ratio',
  '设计温度': 'Design Temperature'
};

export function parseKeyValuePairs(text: string): Array<{ label: string; value: string }> {
  if (!text) return [];
  return text.split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .map(line => {
      const parts = line.split(/[:：]/);
      if (parts.length >= 2) {
        const rawLabel = parts[0].trim();
        const label = KEY_TRANSLATIONS[rawLabel] || rawLabel; // Translate if exists
        return {
          label: label,
          value: parts.slice(1).join(':').trim()
        };
      }
      return { label: line, value: '' };
    });
}

export function parseLines(text: string): string[] {
  if (!text) return [];
  return text.split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0);
}

export function parseSteps(text: string): Array<{ step: number; title: string; description: string }> {
  if (!text) return [];
  return text.split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .map(line => {
      const match = line.match(/^(\d+)\.\s*(.+?)\s*-\s*(.+)$/);
      if (match) {
        return {
          step: parseInt(match[1], 10),
          title: match[2].trim(),
          description: match[3].trim()
        };
      }
      const simpleMatch = line.match(/^(\d+)\.\s*(.+)$/);
      if (simpleMatch) {
        return {
          step: parseInt(simpleMatch[1], 10),
          title: simpleMatch[2].trim(),
          description: ''
        };
      }
      return {
        step: 0,
        title: line,
        description: ''
      };
    });
}

export function parseFAQs(text: string): Array<{ question: string; answer: string }> {
  if (!text) return [];
  return text.split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .map(line => {
      const parts = line.split('|');
      if (parts.length >= 2) {
        return {
          question: parts[0].trim(),
          answer: parts.slice(1).join('|').trim()
        };
      }
      return {
        question: line,
        answer: ''
      };
    });
}

export function parseCertificates(input: string | string[]): Array<{ name: string; image: string }> {
  if (!input) return [];

  // 如果输入是数组（来自 ACF Gallery），直接使用图片 URL
  if (Array.isArray(input)) {
    return input.map(url => ({
      name: 'Certificate', // Gallery 模式下默认名称，或者可以留空
      image: url
    }));
  }

  // 如果输入是字符串（旧模式，每行一个证书名）
  return input.split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .map(name => ({
      name: name,
      image: `/images/certificates/${name.toLowerCase().replace(/\s+/g, '-')}.jpg`
    }));
}

export function transformACFToWordPressFormat(acfData: any): any {
  return {
    ...acfData,
    specifications: parseKeyValuePairs(acfData.specifications || ''),
    features: parseLines(acfData.features || '').map(feature => ({ feature })),
    applications: parseLines(acfData.applications || '').map(application => ({ application })),
    key_attributes: parseKeyValuePairs(acfData.key_attributes || ''),
    lead_time_steps: parseSteps(acfData.lead_time_steps || ''),
    certificates: parseCertificates(acfData.certificates || ''),
    faqs: parseFAQs(acfData.faqs || ''),
    variants: acfData.variants || []
  };
}
