import test from 'node:test';
import assert from 'node:assert/strict';
import { formatProjectBrief } from './formatProjectBrief';
import type { BriefAnswers } from '../page';

const sampleAnswers: BriefAnswers = {
  businessName: 'Eko Roast Coffee',
  businessDescription: 'Specialty coffee roastery and cafe in Lagos.',
  businessOfferings: 'Roasted coffee beans and subscriptions',
  websiteStatus: 'new',
  websiteUrl: '',
  websiteFeatures: ['Browse products or services', 'Purchase products or make payments'],
  additionalFeatures: 'Subscription management dashboard',
  referenceWebsite: 'https://example.com',
  targetAudience: 'Coffee lovers and local cafes',
  audienceLocation: 'country',
  visitorOutcome: 'Order beans online easily',
  availableMaterials: ['Logo and brand assets', 'Product or service images'],
  contentAssistance: 'yes',
  contentNotes: 'Need help writing product descriptions',
  timeline: '1-2-months',
  deadline: '15 March 2027',
  budget: '500k-1m',
  planningNotes: 'Must work smoothly on mobile data',
};

test('formats a complete set of answers into a structured project brief', () => {
  const result = formatProjectBrief(sampleAnswers);

  assert.ok(
    result.startsWith('Hello Apex Code Studio, I would like to talk about a project.')
  );
  assert.ok(result.includes('• Business Name: Eko Roast Coffee'));
  assert.ok(result.includes('• Website Status: Needs a brand-new website'));
  assert.ok(result.includes('• Budget Range: ₦500,000 – ₦1,000,000'));
  assert.ok(result.includes('• Specific Deadline: 15 March 2027'));
});

test('handles empty optional and missing fields gracefully without crashing', () => {
  const emptyAnswers: BriefAnswers = {
    businessName: '',
    businessDescription: '',
    businessOfferings: '',
    websiteStatus: '',
    websiteUrl: '',
    websiteFeatures: [],
    additionalFeatures: '',
    referenceWebsite: '',
    targetAudience: '',
    audienceLocation: '',
    visitorOutcome: '',
    availableMaterials: [],
    contentAssistance: '',
    contentNotes: '',
    timeline: '',
    deadline: '',
    budget: '',
    planningNotes: '',
  };

  const result = formatProjectBrief(emptyAnswers);

  assert.ok(result.includes('• Business Name: N/A'));
  assert.ok(result.includes('• Features Needed: N/A'));
  assert.ok(result.includes('• Materials Ready: None yet'));
  assert.equal(result.includes('• Current Website:'), false);
  assert.equal(result.includes('• Specific Deadline:'), false);
});

