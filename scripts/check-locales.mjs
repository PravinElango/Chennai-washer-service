import { en } from '../src/i18n/en.js';

const allowedPlaceholders = new Set([
  'address', 'availability', 'availabilitySeo', 'brandCoverage', 'city',
  'cityLocative', 'legalName', 'machineTypes', 'machineTypesMeta', 'name', 'phone', 'whatsapp',
  'area', 'brand', 'problem', 'question', 'serviceArea', 'symptom',
]);

function checkPlaceholders(dictionary) {
  const visit = (value, path) => {
    if (Array.isArray(value)) return value.forEach((entry, index) => visit(entry, `${path}[${index}]`));
    if (value && typeof value === 'object') return Object.entries(value).forEach(([key, entry]) => visit(entry, `${path}.${key}`));
    for (const [, placeholder] of value.matchAll(/\{([^}]+)\}/g)) {
      if (!allowedPlaceholders.has(placeholder)) throw new Error(`Unknown placeholder {${placeholder}} at ${path}`);
    }
  };
  visit(dictionary, 'root');
}

checkPlaceholders(en);
console.log('English copy uses supported placeholders.');
