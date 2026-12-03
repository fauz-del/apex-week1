import type { BriefAnswers } from "@/app/page"; // adjust path if needed

type StepProps = {
  answers: BriefAnswers;
  updateAnswers: <K extends keyof BriefAnswers>(
    field: K,
    value: BriefAnswers[K]
  ) => void;
  errors?: Record<string, string>;
};

export default function StepThree({ 
  answers, 
  updateAnswers, 
  errors }: StepProps) {
  const locations = [
    { value: "local", label: "Within my city or local area" },
    { value: "country", label: "Across my country" },
    { value: "international", label: "In different countries" },
    { value: "mixed", label: "A combination of these" },
  ];

  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-widest text-gold mb-2">
        Step 03 / Your Audience
      </p>

      <h2 className="text-2xl font-semibold text-white mb-2">
        Who are you trying to reach?
      </h2>

      <p className="text-sm text-neutral-400 mb-8">
        A website should make sense to the people it&apos;s built for. Tell us a little about the people you want to reach.
      </p>

      <div className="flex flex-col gap-5">
        <div>
          <label
            htmlFor="targetAudience"
            className="block font-sans text-sm font-medium text-neutral-300 mb-2"
          >
            Who are your ideal customers or visitors?
          </label>
          <textarea
            id="targetAudience"
            name="targetAudience"
            rows={4}
            placeholder="Describe the people most likely to use your products or services..."
            className="apex-input w-full resize-none"
            value={answers.targetAudience}
            onChange={(e) => updateAnswers("targetAudience", e.target.value)}
          />
          {errors?.targetAudience && (
            <p role="alert" className="text-xs text-red-400 mt-1.5">
              {errors.targetAudience}
            </p>
          )}
        </div>

        <fieldset className="pt-1">
          <legend className="block font-sans text-sm font-medium text-neutral-300 mb-3">
            Where are most of your customers based?
          </legend>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {locations.map((location) => (
              <label
                key={location.value}
                className="flex items-center gap-3 p-3.5 rounded-lg border border-neutral-800 bg-neutral-900/40 hover:border-neutral-700 has-[:checked]:border-gold has-[:checked]:bg-neutral-900/80 cursor-pointer transition-colors"
              >
                <input
                  type="radio"
                  name="audienceLocation"
                  value={location.value}
                  checked={answers.audienceLocation === location.value}
                  onChange={(e) => updateAnswers("audienceLocation", e.target.value)}
                  className="accent-gold w-4 h-4 shrink-0"
                />
                <span className="text-sm text-neutral-300">
                  {location.label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label
            htmlFor="visitorOutcome"
            className="block font-sans text-sm font-medium text-neutral-300 mb-2"
          >
            What should visitors understand or do after visiting your website?
          </label>
          <textarea
            id="visitorOutcome"
            name="visitorOutcome"
            rows={4}
            placeholder="For example, understand your services, trust your business, or make a booking..."
            className="apex-input w-full resize-none"
            value={answers.visitorOutcome}
            onChange={(e) => updateAnswers("visitorOutcome", e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
