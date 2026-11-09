import type { DemoConfig } from './engine';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample studio (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 */
export const demoConfig: DemoConfig = {
  id: 'tailoring-studio-basting',
  preset: sitePreset,
  business: {
    name: 'Selvedge Tailoring',
    timezone: 'America/New_York',
    email: 'fittings@selvedge.example',
    phone: '+1 617-555-0182',
    address: '1418 Washington Street, Boston, MA 02118',
  },
  ownerEmail: 'owner@selvedge.example',
  referencePrefix: 'SV',
  sampleNotes: [
    'Two pairs of wool suit trousers to shorten — I’ll bring the shoes I wear with them.',
    'Navy suit jacket, sleeves a little long and loose at the waist. Wedding on the 14th of next month.',
    'Wool overcoat: lining torn at the left pocket and a button missing.',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Nora Callahan', email: 'nora.callahan@example.com', phone: '+1 617 555 0114' },
    { name: 'James Whitfield', email: 'j.whitfield@example.com', phone: '+1 617 555 0127' },
    { name: 'Amara Osei', email: 'amara.osei@example.com', phone: '+1 617 555 0133' },
    { name: 'Daniel Reyes', email: 'daniel.reyes@example.com', phone: '+1 617 555 0141' },
    { name: 'Helen Park', email: 'helen.park@example.com', phone: '+1 617 555 0156' },
    { name: 'Tomás Ferreira', email: 'tomas.f@example.com', phone: '+1 617 555 0162' },
    { name: 'Claire Donnelly', email: 'claire.d@example.com', phone: '+1 617 555 0175' },
    { name: 'Marcus Bell', email: 'marcus.bell@example.com', phone: '+1 617 555 0188' },
    { name: 'Priya Nair', email: 'priya.nair@example.com', phone: '+1 617 555 0193' },
    { name: 'Samuel Grant', email: 'sam.grant@example.com', phone: '+1 617 555 0109' },
  ],
};
