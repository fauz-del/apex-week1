"use client";

import { useState } from "react";
import type { BriefAnswers } from "@/app/page";

interface StepSixProps {
  answers: BriefAnswers;
  onEditStep?: (stepNumber: number) => void;
}
const STUDIO_WHATSAPP = "+2348145930162";
const STUDIO_EMAIL = "hello@apexcodestudio.store";
const LABELS: Record<string, string> = {
  existing: "Existing website (needs improvement)",
  new: "Needs a brand-new website",
  different: "Existing website (needs a different direction)",
  local: "Local / within city",
  country: "Across the country",
  international: "International",
  mixed: "Local, national & international",
  yes: "Needs help preparing materials",
  no: "Can provide all materials",
  unsure: "Unsure about content support",
  urgent: "As soon as possible",
  "1-2-months": "Within 1–2 months",
  "3-6-months": "Within 3–6 months",
  flexible: "Flexible timeline",
  "below-500k": "Below ₦500,000",
  "500k-1m": "₦500,000 – ₦1,000,000",
  "1m-3m": "₦1,000,000 – ₦3,000,000",
  "above-3m": "Above ₦3,000,000",
  undecided: "Budget undecided",
};

function formatProjectBrief(answers: BriefAnswers): string {
  const lines: string[] = [
    "Hello Apex Code Studio, I would like to talk about a project.",
    "",
    "01 / ABOUT THE BUSINESS",
    `• Business Name: ${answers.businessName || "N/A"}`,
    `• Overview: ${answers.businessDescription || "N/A"}`,
  ];

  if (answers.businessOfferings.trim()) {
    lines.push(
      `• Products / Services: ${answers.businessOfferings.trim()}`
    );
  }

  lines.push(
    `• Website Status: ${
      LABELS[answers.websiteStatus] ||
      answers.websiteStatus ||
      "N/A"
    }`
  );

  if (answers.websiteUrl.trim()) {
    lines.push(`• Current Website: ${answers.websiteUrl.trim()}`);
  }

  lines.push(
    "",
    "02 / WEBSITE REQUIREMENTS",
    `• Features Needed: ${
      answers.websiteFeatures.length
        ? answers.websiteFeatures.join(", ")
        : "N/A"
    }`
  );

  if (answers.additionalFeatures.trim()) {
    lines.push(
      `• Additional Functionality: ${answers.additionalFeatures.trim()}`
    );
  }

  if (answers.referenceWebsite.trim()) {
    lines.push(
      `• Reference Website: ${answers.referenceWebsite.trim()}`
    );
  }

  lines.push(
    "",
    "03 / TARGET AUDIENCE",
    `• Ideal Customers: ${answers.targetAudience || "N/A"}`,
    `• Customer Base: ${
      LABELS[answers.audienceLocation] ||
      answers.audienceLocation ||
      "N/A"
    }`
  );

  if (answers.visitorOutcome.trim()) {
    lines.push(
      `• Expected Visitor Outcome: ${answers.visitorOutcome.trim()}`
    );
  }

  lines.push(
    "",
    "04 / CONTENT READINESS",
    `• Materials Ready: ${
      answers.availableMaterials.length
        ? answers.availableMaterials.join(", ")
        : "None yet"
    }`,
    `• Content Assistance: ${
      LABELS[answers.contentAssistance] ||
      answers.contentAssistance ||
      "N/A"
    }`
  );

  if (answers.contentNotes.trim()) {
    lines.push(`• Content Notes: ${answers.contentNotes.trim()}`);
  }

  lines.push(
    "",
    "05 / PROJECT PLANNING",
    `• Expected Timeline: ${
      LABELS[answers.timeline] ||
      answers.timeline ||
      "N/A"
    }`
  );

  if (answers.deadline.trim()) {
    lines.push(`• Specific Deadline: ${answers.deadline.trim()}`);
  }

  lines.push(
    `• Budget Range: ${
      LABELS[answers.budget] ||
      answers.budget ||
      "N/A"
    }`
  );

  if (answers.planningNotes.trim()) {
    lines.push(`• Planning Notes: ${answers.planningNotes.trim()}`);
  }

  return lines.join("\n");
}

export default function StepSix({
  answers,
  onEditStep,
}: StepSixProps) {
  const [copied, setCopied] = useState(false);

  const briefText = formatProjectBrief(answers);

  const encodedBrief = encodeURIComponent(briefText);

  const emailSubject = encodeURIComponent(
    `Website Project Brief — ${answers.businessName || "New Enquiry"}`
  );

  const whatsappUrl = `https://wa.me/${STUDIO_WHATSAPP}?text=${encodedBrief}`;

  const mailtoUrl = `mailto:${STUDIO_EMAIL}?subject=${emailSubject}&body=${encodedBrief}`;

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(briefText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement("textarea");

      textarea.value = briefText;
      document.body.appendChild(textarea);

      textarea.select();

      const successful = document.execCommand("copy");

      document.body.removeChild(textarea);

      if (successful) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    }
  };

  const sections = [
    {
      step: 1,
      number: "01",
      title: "About the business",
      items: [
        { label: "Business", value: answers.businessName },
        { label: "Overview", value: answers.businessDescription },
        {
          label: "Website status",
          value: LABELS[answers.websiteStatus] || answers.websiteStatus,
        },
        { label: "Current URL", value: answers.websiteUrl },
        { label: "Products / Services", value: answers.businessOfferings },
      ],
    },
    {
      step: 2,
      number: "02",
      title: "Website requirements",
      items: [
        {
          label: "Features",
          value: answers.websiteFeatures.length
            ? answers.websiteFeatures.join(", ")
            : "",
        },
        { label: "Extra notes", value: answers.additionalFeatures },
        { label: "Reference site", value: answers.referenceWebsite },
      ],
    },
    {
      step: 3,
      number: "03",
      title: "Target audience",
      items: [
        { label: "Ideal customers", value: answers.targetAudience },
        {
          label: "Customer base",
          value:
            LABELS[answers.audienceLocation] ||
            answers.audienceLocation,
        },
        { label: "Visitor goal", value: answers.visitorOutcome },
      ],
    },
    {
      step: 4,
      number: "04",
      title: "Content readiness",
      items: [
        {
          label: "Ready materials",
          value: answers.availableMaterials.length
            ? answers.availableMaterials.join(", ")
            : "",
        },
        {
          label: "Content help",
          value:
            LABELS[answers.contentAssistance] ||
            answers.contentAssistance,
        },
        { label: "Notes", value: answers.contentNotes },
      ],
    },
    {
      step: 5,
      number: "05",
      title: "Project planning",
      items: [
        {
          label: "Timeline",
          value: LABELS[answers.timeline] || answers.timeline,
        },
        { label: "Target date", value: answers.deadline },
        {
          label: "Budget",
          value: LABELS[answers.budget] || answers.budget,
        },
        { label: "Planning notes", value: answers.planningNotes },
      ],
    },
  ];

  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-widest text-gold mb-2">
        Step 06 / Final Review
      </p>

      <h2 className="text-2xl font-semibold text-white mb-2">
        Your project brief, at a glance.
      </h2>

      <p className="text-sm text-neutral-400 mb-8">
        Take a moment to review your answers below. Click Edit on
        any section to make changes before sending your enquiry.
      </p>

      <div className="flex flex-col gap-3.5 mb-6">
        {sections.map((section) => {
          const filledItems = section.items.filter((item) =>
            Boolean(item.value?.trim())
          );

          return (
            <div
              key={section.number}
              className="p-4 rounded-lg border border-neutral-800 bg-neutral-900/40"
            >
              <div className="flex items-center justify-between gap-4 mb-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-mono text-xs font-medium text-gold bg-gold/10 border border-gold/20 px-2 py-0.5 rounded shrink-0">
                    {section.number}
                  </span>

                  <h3 className="font-sans text-sm font-medium text-white truncate">
                    {section.title}
                  </h3>
                </div>

                {onEditStep && (
                  <button
                    type="button"
                    onClick={() => onEditStep(section.step)}
                    className="font-mono text-xs uppercase tracking-wider text-neutral-400 hover:text-gold transition-colors shrink-0"
                  >
                    Edit
                  </button>
                )}
              </div>

              {filledItems.length > 0 ? (
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-2.5 border-t border-neutral-800/80">
                  {filledItems.map((item) => (
                    <div key={item.label} className="min-w-0">
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                        {item.label}
                      </dt>

                      <dd className="text-xs text-neutral-200 mt-0.5 break-words leading-relaxed">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="text-xs text-neutral-500 italic pt-2 border-t border-neutral-800/80">
                  No details entered for this section yet.
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-4 mb-5">
        <p className="font-mono text-[11px] uppercase tracking-widest text-gold mb-1">
          Share Your Brief Directly
        </p>

        <p className="text-xs text-neutral-400 mb-4">
          Copy your formatted brief or send it straight to us via
          WhatsApp or email.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
         
          <button
            type="button"
            onClick={handleCopyBrief}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-neutral-700 bg-neutral-900 hover:border-gold text-xs font-mono uppercase tracking-wider text-white transition-colors"
          >
            {copied ? "Copied!" : "Copy Brief"}
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-xs font-mono uppercase tracking-wider text-emerald-300 transition-colors"
          >
            WhatsApp
          </a>

          <a
            href={mailtoUrl}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-gold/30 bg-gold/10 hover:bg-gold/20 text-xs font-mono uppercase tracking-wider text-gold transition-colors"
          >
            Send Email
          </a>
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-lg border border-gold/25 bg-gold/5 p-4">
        <span className="font-mono text-xs text-gold mt-0.5 shrink-0">
          NOTE
        </span>

        <p className="text-xs text-neutral-300 leading-relaxed">
          Before sending, make sure your project details are accurate.
          Click{" "}
          <span className="text-white font-medium">Edit</span> on any
          section above to jump back and update your answers.
        </p>
      </div>
    </div>
  );
}
