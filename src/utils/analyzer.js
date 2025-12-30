// src/utils/analyzer.js

const TYPE_MAP = {
  STRING: 'string',
  NUMBER: 'number',
  BOOLEAN: 'boolean',
  NULL: 'null',
  ARRAY: 'array',
  OBJECT: 'object',
};

const getType = (val) => {
  if (val === null) return TYPE_MAP.NULL;
  if (Array.isArray(val)) return TYPE_MAP.ARRAY;
  if (typeof val === 'object') return TYPE_MAP.OBJECT;
  return typeof val;
};

//  Zod Schema Generator (Kept from prev step) 
const generateZodSchema = (data, indent = 0) => {
  const pad = '  '.repeat(indent);
  const type = getType(data);

  if (type === TYPE_MAP.STRING) return 'z.string()';
  if (type === TYPE_MAP.NUMBER) return 'z.number()';
  if (type === TYPE_MAP.BOOLEAN) return 'z.boolean()';
  if (type === TYPE_MAP.NULL) return 'z.unknown().nullable()'; 

  if (type === TYPE_MAP.ARRAY) {
    if (data.length === 0) return 'z.array(z.unknown())';
    const innerSchema = generateZodSchema(data[0], indent);
    return `z.array(${innerSchema})`;
  }

  if (type === TYPE_MAP.OBJECT) {
    const keys = Object.keys(data);
    if (keys.length === 0) return 'z.record(z.string(), z.any())';

    let block = `z.object({\n`;
    keys.forEach((key) => {
      const valSchema = generateZodSchema(data[key], indent + 1);
      block += `${pad}  ${key}: ${valSchema},\n`;
    });
    block += `${pad}})`;
    return block;
  }

  return 'z.any()';
};

// --- TS Interface Generator (Kept from prev step) ---
const generateInterface = (data, keyName = 'Root', indent = 0) => {
  const pad = '  '.repeat(indent);
  const type = getType(data);

  if (type === TYPE_MAP.STRING) return 'string';
  if (type === TYPE_MAP.NUMBER) return 'number';
  if (type === TYPE_MAP.BOOLEAN) return 'boolean';
  if (type === TYPE_MAP.NULL) return 'any'; 

  if (type === TYPE_MAP.ARRAY) {
    if (data.length === 0) return 'any[]';
    // Heuristic: take the first item to define the array type
    const innerType = generateInterface(data[0], keyName, indent);
    // If inner type is an object definition, wrap it in parens before adding [] 
    // (though standard TS handles obj[] fine, this is safer for complex unions)
    return innerType.includes('{') ? `${innerType}[]` : `${innerType}[]`;
  }

  if (type === TYPE_MAP.OBJECT) {
    const keys = Object.keys(data);
    if (keys.length === 0) return 'Record<string, any>';

    let block = `{\n`;
    keys.forEach((key) => {
      // In v2, we could determine optionality here
      const valType = generateInterface(data[key], key, indent + 1);
      block += `${pad}  ${key}: ${valType};\n`;
    });
    block += `${pad}}`;
    return block;
  }

  return 'any';
};

// --- Checklist Generator (Kept from prev step) ---
const generateChecklist = (data, path = 'root', list = []) => {
  const type = getType(data);
  if (type === TYPE_MAP.NULL) {
    list.push(`⚠️ Field \`${path}\` is null. Ensure UI handles empty states safely.`);
  }
  if (type === TYPE_MAP.ARRAY) {
    list.push(`🛡️ Check \`${path}\` length before mapping to avoid rendering empty containers.`);
    if (data.length > 0) generateChecklist(data[0], `${path}[0]`, list);
  }
  if (type === TYPE_MAP.OBJECT) {
     Object.keys(data).forEach(key => generateChecklist(data[key], `${path}.${key}`, list));
  }
  if (path.toLowerCase().includes('id')) {
     list.push(`🔑 Ensure \`${path}\` is unique if used as a React key.`);
  }
  return list;
};


// --- NEW: Heuristic Mock Data Generator ---
const generateMockData = (data, keyName = '') => {
  const type = getType(data);
  const lowerKey = keyName.toLowerCase();

  if (type === TYPE_MAP.STRING) {
    if (lowerKey.includes('email')) return 'mock.user@example.com';
    if (lowerKey.includes('name') && !lowerKey.includes('file')) return 'John Doe';
    if (lowerKey.includes('title')) return 'Example Title Header';
    if (lowerKey.includes('desc')) return 'This is a mock description text used for UI prototyping.';
    if (lowerKey.includes('url') || lowerKey.includes('link')) return 'https://example.com/resource';
    if (lowerKey.includes('image') || lowerKey.includes('avatar')) return 'https://placehold.co/400';
    if (lowerKey.includes('date') || lowerKey.includes('_at')) return new Date().toISOString();
    if (lowerKey.includes('id') || lowerKey.endsWith('uuid')) return crypto.randomUUID ? crypto.randomUUID() : `mock-id-${Math.floor(Math.random() * 1000)}`;
    return 'mock-string-value';
  }

  if (type === TYPE_MAP.NUMBER) {
    if (lowerKey.includes('id')) return Math.floor(Math.random() * 100000);
    if (lowerKey.includes('price') || lowerKey.includes('amount')) return +(Math.random() * 100).toFixed(2);
    if (lowerKey.includes('count') || lowerKey.includes('total')) return Math.floor(Math.random() * 50);
    if (lowerKey.includes('year')) return 2024;
    return Math.floor(Math.random() * 100);
  }

  if (type === TYPE_MAP.BOOLEAN) {
    if (lowerKey.startsWith('is') || lowerKey.startsWith('has')) return true;
    return Math.random() > 0.5;
  }

  if (type === TYPE_MAP.NULL) return null;

  if (type === TYPE_MAP.ARRAY) {
    if (data.length === 0) return [];
    // Generate 3 items based on the structure of the first item
    const template = data[0];
    return [
      generateMockData(template, keyName),
      generateMockData(template, keyName),
      generateMockData(template, keyName)
    ];
  }

  if (type === TYPE_MAP.OBJECT) {
    const mockObj = {};
    Object.keys(data).forEach(key => {
      mockObj[key] = generateMockData(data[key], key);
    });
    return mockObj;
  }

  return 'unknown';
};


// --- UPDATED: Main Analyzer Function ---
export const analyzeResponse = (rawJson) => {
  try {
    const parsed = JSON.parse(rawJson);
    
    // 1. TS Contract
    const contractBody = generateInterface(parsed);
    const contract = `interface ApiResponse ${contractBody}`;
    
    // 2. Zod Schema
    const zodBody = generateZodSchema(parsed);
    const zod = `import { z } from 'zod';\n\nexport const apiResponseSchema = ${zodBody};`;

    // 3. Checklist
    const checklist = generateChecklist(parsed);

    // 4. Mock Data (New)
    const mockDataRaw = generateMockData(parsed);
    // Pretty print the JSON string
    const mockData = JSON.stringify(mockDataRaw, null, 2);


    return {
      success: true,
      contract,
      zod,
      checklist,
      mockData, // Added to result
    };
  } catch (e) {
    return {
      success: false,
      error: e.message
    };
  }
};

// src/utils/analyzer.js

export const downloadFile = (content, fileName, contentType) => {
  const a = document.createElement("a");
  const file = new Blob([content], { type: contentType });
  a.href = URL.createObjectURL(file);
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(a.href);
};