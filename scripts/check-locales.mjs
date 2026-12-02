import { en } from '../src/i18n/en.js';
import { ta } from '../src/i18n/ta.js';

const allowedPlaceholders = new Set([
  'address', 'availability', 'availabilitySeo', 'brandCoverage', 'city',
  'cityLocative', 'machineTypes', 'machineTypesMeta', 'name', 'phone',
  'area', 'brand', 'problem', 'question', 'serviceArea', 'symptom',
]);

function compareShape(english, tamil, path = 'root') {
  if (Array.isArray(english) || Array.isArray(tamil)) {
    if (!Array.isArray(english) || !Array.isArray(tamil) || english.length !== tamil.length) {
      throw new Error(`Translation arrays do not match at ${path}`);
    }
    english.forEach((value, index) => compareShape(value, tamil[index], `${path}[${index}]`));
    return;
  }

  const englishObject = english && typeof english === 'object';
  const tamilObject = tamil && typeof tamil === 'object';
  if (englishObject || tamilObject) {
    if (!englishObject || !tamilObject) throw new Error(`Translation types do not match at ${path}`);
    const englishKeys = Object.keys(english).sort();
    const tamilKeys = Object.keys(tamil).sort();
    if (englishKeys.join('|') !== tamilKeys.join('|')) throw new Error(`Translation keys do not match at ${path}`);
    englishKeys.forEach((key) => compareShape(english[key], tamil[key], `${path}.${key}`));
    return;
  }

  if (typeof english !== 'string' || typeof tamil !== 'string') {
    throw new Error(`Translation leaf is not text at ${path}`);
  }
}

function checkPlaceholders(dictionary, language) {
  const visit = (value, path) => {
    if (Array.isArray(value)) return value.forEach((entry, index) => visit(entry, `${path}[${index}]`));
    if (value && typeof value === 'object') return Object.entries(value).forEach(([key, entry]) => visit(entry, `${path}.${key}`));
    for (const [, placeholder] of value.matchAll(/\{([^}]+)\}/g)) {
      if (!allowedPlaceholders.has(placeholder)) throw new Error(`Unknown placeholder {${placeholder}} in ${language}:${path}`);
    }
  };
  visit(dictionary, 'root');
}

compareShape(en, ta);
checkPlaceholders(en, 'en');
checkPlaceholders(ta, 'ta');
console.log('English and Tamil dictionaries have matching keys and supported placeholders.');
