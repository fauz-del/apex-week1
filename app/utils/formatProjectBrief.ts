import type { BriefAnswers } from '@/app/page';

export const BRIEF_LABELS: Record<string, string> = {
  existing: 'Existing website (needs improvement)',
  new: 'Needs a brand-new website',
  different: 'Existing website (needs a different direction)',
  local: 'Local / within city',
  country: 'Across the country',
  international: 'International',
  mixed: 'Local, national & international',
  yes: 'Needs help preparing materials',
  no: 'Can provide all materials',
  unsure: 'Unsure about content support',
  urgent: 'As soon as possible',
  '1-2-months': 'Within 1–2 months',
  '3-6-months': 'Within 3–6 months',
  flexible: 'Flexible timeline',
  'below-500k': 'Below ₦500,000',
  '500k-1m': '₦500,000 – ₦1,000,000',
  '1m-3m': '₦1,000,000 – ₦3,000,000',
  'above-3m': 'Above ₦3,000,000',
  undecided: 'Budget undecided',
};

export function formatProjectBrief(answers: BriefAnswers): string {
  const lines: string[] = [
    'Hello Apex Code Studio, I would like to talk about a project.',
    '',
    '01 / ABOUT THE BUSINESS',
    `• Business Name: ${answers.businessName || 'N/A'}`,
    `• Overview: ${answers.businessDescription || 'N/A'}`,
  ];

  if (answers.businessOfferings.trim()) {
    lines.push(`• Products / Services: ${answers.businessOfferings.trim()}`);
  }
  lines.push(
    `• Website Status: ${BRIEF_LABELS[answers.websiteStatus] || answers.websiteStatus || 'N/A'}`
  );
  if (answers.websiteUrl.trim()) {
    lines.push(`• Current Website: ${answers.websiteUrl.trim()}`);
  }

  lines.push(
    '',
    '02 / WEBSITE REQUIREMENTS',
    `• Features Needed: ${
      answers.websiteFeatures.length ? answers.websiteFeatures.join(', ') : 'N/A'
    }`
  );
  if (answers.additionalFeatures.trim()) {
    lines.push(`• Additional Functionality: ${answers.additionalFeatures.trim()}`);
  }
  if (answers.referenceWebsite.trim()) {
    lines.push(`• Reference Website: ${answers.referenceWebsite.trim()}`);
  }

  lines.push(
    '',
    '03 / TARGET AUDIENCE',
    `• Ideal Customers: ${answers.targetAudience || 'N/A'}`,
    `• Customer Base: ${BRIEF_LABELS[answers.audienceLocation] || answers.audienceLocation || 'N/A'}`
  );
  if (answers.visitorOutcome.trim()) {
    lines.push(`• Expected Visitor Outcome: ${answers.visitorOutcome.trim()}`);
  }

  lines.push(
    '',
    '04 / CONTENT READINESS',
    `• Materials Ready: ${
      answers.availableMaterials.length
        ? answers.availableMaterials.join(', ')
        : 'None yet'
    }`,
    `• Content Assistance: ${
      BRIEF_LABELS[answers.contentAssistance] || answers.contentAssistance || 'N/A'
    }`
  );
  if (answers.contentNotes.trim()) {
    lines.push(`• Content Notes: ${answers.contentNotes.trim()}`);
  }

  lines.push(
    '',
    '05 / PROJECT PLANNING',
    `• Expected Timeline: ${BRIEF_LABELS[answers.timeline] || answers.timeline || 'N/A'}`
  );
  if (answers.deadline.trim()) {
    lines.push(`• Specific Deadline: ${answers.deadline.trim()}`);
  }
  lines.push(
    `• Budget Range: ${BRIEF_LABELS[answers.budget] || answers.budget || 'N/A'}`
  );
  if (answers.planningNotes.trim()) {
    lines.push(`• Planning Notes: ${answers.planningNotes.trim()}`);
  }

  return lines.join('\n');
}
