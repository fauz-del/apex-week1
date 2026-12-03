import type { BriefAnswers } from "@/app/page"; // adjust path to your HomePage

type StepOneProps = {
  answers: BriefAnswers;
  updateAnswers: <K extends keyof BriefAnswers>(
    field: K,
    value: BriefAnswers[K]
  ) => void;
  errors?: Record<string, string>;
};

export default function StepOne({
  answers,
  updateAnswers,
  errors,
}: StepOneProps) {

  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-widest text-gold mb-2">
        Step 01 / Business Information
      </p>

      <h2 className="text-2xl font-semibold text-white mb-2">
        First, tell us about your business.
      </h2>

      <p className="text-sm text-neutral-400 mb-8">
        We&apos;d like to understand what your business offers and where it currently stands online.
      </p>

      <div className="flex flex-col gap-5">
        <div>
          <label
            htmlFor="businessName"
            className="block font-sans text-sm font-medium text-neutral-300 mb-2"
          >
            What&apos;s your business or brand called?
          </label>
          <input
            type="text"
            id="businessName"
            name="businessName"
            placeholder="e.g. Eko Roast Coffee"
            required
            className="apex-input w-full"
            value={answers.businessName}
            onChange={(e) => updateAnswers("businessName", e.target.value)}
          />
          {errors?.businessName && (
           <p role="alert" className="text-xs text-red-400 mt-1.5">
            {errors.businessName}
          </p>
          )}
        </div>

        <div>
          <label
            htmlFor="businessDescription"
            className="block font-sans text-sm font-medium text-neutral-300 mb-2"
          >
            What does your business do?
          </label>
          <textarea
            id="businessDescription"
            name="businessDescription"
            rows={5}
            placeholder="Tell us what you do, who you serve, and what your business offers."
            required
            className="apex-input w-full resize-none"
            value={answers.businessDescription}
            onChange={(e) => updateAnswers("businessDescription", e.target.value)}
          />
          {errors?.businessDescription && (
            <p role="alert" className="text-xs text-red-400 mt-1.5">
             {errors.businessDescription}
            </p>
            )}
        </div>

        <div>
          <label
            htmlFor="businessOfferings"
            className="block font-sans text-sm font-medium text-neutral-300 mb-2"
          >
            What products or services do you offer?
          </label>
          <textarea
            id="businessOfferings"
            name="businessOfferings"
            rows={3}
            placeholder="List your main products or services."
            className="apex-input w-full resize-none"
            value={answers.businessOfferings}
            onChange={(e) => updateAnswers("businessOfferings", e.target.value)}
          />
        </div>

        <fieldset className="pt-1">
          <legend className="block font-sans text-sm font-medium text-neutral-300 mb-3">
            Does your business currently have a website?
          </legend>

          <div className="flex flex-col gap-2.5">
            {[
              { value: "existing", label: "Yes, and I want to improve it." },
              { value: "new", label: "No, I need a new website." },
              { value: "different", label: "I have a website, but need something different." },
            ].map((option) => (
              <label
                key={option.value}
                className="flex items-center gap-3 p-3.5 rounded-lg border border-neutral-800 bg-neutral-900/40 hover:border-neutral-700 has-[:checked]:border-gold has-[:checked]:bg-neutral-900/80 cursor-pointer transition-colors"
              >
                <input
                  type="radio"
                  name="websiteStatus"
                  value={option.value}
                  checked={answers.websiteStatus === option.value}
                  onChange={(e) => updateAnswers("websiteStatus", e.target.value)}
                  className="accent-gold w-4 h-4 shrink-0"
                />
                <span className="text-sm text-neutral-300">{option.label}</span>
              </label>
            ))}
          </div>
          {errors?.websiteStatus && (
           <p role="alert" className="text-xs text-red-400 mt-2">
             {errors.websiteStatus}
            </p>
          )}

        </fieldset>

        <div>
          <label
            htmlFor="websiteUrl"
            className="block font-sans text-sm font-medium text-neutral-300 mb-2"
          >
            If you have a website, share its link.
          </label>
          <input
            type="url"
            id="websiteUrl"
            name="websiteUrl"
            placeholder="https://yourwebsite.com"
            className="apex-input w-full"
            value={answers.websiteUrl}
            onChange={(e) => updateAnswers("websiteUrl", e.target.value)}
          />
          <p className="text-xs text-neutral-500 mt-1.5">
            Optional — only if you have an existing website.
          </p>
        </div>
      </div>
    </div>
  );
}
