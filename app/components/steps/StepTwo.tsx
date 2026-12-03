import type { BriefAnswers } from "@/app/page"; // adjust path if needed

type StepProps = {
  answers: BriefAnswers;
  updateAnswers: <K extends keyof BriefAnswers>(
    field: K,
    value: BriefAnswers[K]
  ) => void;
  errors?: Record<string, string>;
};

export default function StepTwo({ 
  answers, 
  updateAnswers, 
  errors,
 }: StepProps) {
  const features = [
    "Learn about the business and its services",
    "Browse products or services",
    "Purchase products or make payments",
    "Book appointments or consultations",
    "Request a quote or submit an enquiry",
    "Create an account or sign in",
    "Read articles, news or updates",
    "View a portfolio or previous work",
  ];

  const toggleFeature = (feature: string) => {
    const updated = answers.websiteFeatures.includes(feature)
      ? answers.websiteFeatures.filter((item) => item !== feature)
      : [...answers.websiteFeatures, feature];
    updateAnswers("websiteFeatures", updated);
  };

  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-widest text-gold mb-2">
        Step 02 / Website Requirements
      </p>

      <h2 className="text-2xl font-semibold text-white mb-2">
        What should your website make possible?
      </h2>

      <p className="text-sm text-neutral-400 mb-8">
        Think about what visitors should be able to do when they land on your website. Select everything that applies.
      </p>

      <div className="flex flex-col gap-5">
        <fieldset>
          <legend className="block font-sans text-sm font-medium text-neutral-300 mb-1">
            What should visitors be able to do?
          </legend>

          <p className="text-xs text-neutral-500 mb-3">
            Select all that apply.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {features.map((feature) => (
              <label
                key={feature}
                className="flex items-start gap-3 p-3.5 rounded-lg border border-neutral-800 bg-neutral-900/40 hover:border-neutral-700 has-[:checked]:border-gold has-[:checked]:bg-neutral-900/80 cursor-pointer transition-colors"
              >
                <input
                  type="checkbox"
                  name="websiteFeatures"
                  value={feature}
                  checked={answers.websiteFeatures.includes(feature)}
                  onChange={() => toggleFeature(feature)}
                  className="accent-gold w-4 h-4 mt-0.5 shrink-0"
                />
                <span className="text-sm text-neutral-300 leading-snug">
                  {feature}
                </span>
              </label>
            ))}
          </div>
          {errors?.websiteFeatures && (
            <p role="alert" className="text-xs text-red-400 mt-2">
              {errors.websiteFeatures}
            </p>
          )}
        </fieldset>

        <div className="pt-1">
          <label
            htmlFor="additionalFeatures"
            className="block font-sans text-sm font-medium text-neutral-300 mb-2"
          >
            Is there a specific feature or functionality you already have in mind?
          </label>
          <textarea
            id="additionalFeatures"
            name="additionalFeatures"
            rows={4}
            placeholder="Describe anything not covered above..."
            className="apex-input w-full resize-none"
            value={answers.additionalFeatures}
            onChange={(e) => updateAnswers("additionalFeatures", e.target.value)}
          />
        </div>

        <div>
          <label
            htmlFor="referenceWebsite"
            className="block font-sans text-sm font-medium text-neutral-300 mb-2"
          >
            Are there any websites whose functionality you like?
          </label>
          <input
            type="url"
            id="referenceWebsite"
            name="referenceWebsite"
            placeholder="https://example.com"
            className="apex-input w-full"
            value={answers.referenceWebsite}
            onChange={(e) => updateAnswers("referenceWebsite", e.target.value)}
          />
          <p className="text-xs text-neutral-500 mt-1.5">
            Optional — share a website that has something you&apos;d like yours to do.
          </p>
        </div>
      </div>
    </div>
  );
}
