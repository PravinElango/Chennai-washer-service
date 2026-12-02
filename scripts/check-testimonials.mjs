import { testimonials } from '../src/config/testimonials.js';

const samples = testimonials.filter((item) => item.isSample === true);
if (samples.length) {
  console.warn(`PRE-LAUNCH REMINDER: ${samples.length} sample review(s) are still visible: ${samples.map((item) => `${item.nameEn} (${item.areaEn})`).join(', ')}. Replace each with a real, consented customer quote before publishing.`);
} else {
  console.log('All testimonial entries are marked as real customer content.');
}
