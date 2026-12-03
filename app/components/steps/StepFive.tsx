import type { BriefAnswers } from "@/app/page"; 

type StepProps = {
  answers: BriefAnswers;
  updateAnswers: <K extends keyof BriefAnswers>(
    field: K,
    value: BriefAnswers[K]
  ) => void;
  errors?: Record<string, string>;
};

export default function StepFive({ 
  answers, 
  updateAnswers, 
  errors }: StepProps) {
  const timelines = [
    { value: "urgent", label: "As soon as possible" },
    { value: "1-2-months", label: "Within 1–2 months" },
    { value: "3-6-months", label: "Within 3–6 months" },
    { value: "flexible", label: "I'm flexible with the timeline" },
  ];

  const budgets = [
    { value: "below-500k", label: "Below ₦500,000" },
    { value: "500k-1m", label: "₦500,000 – ₦1,000,000" },
    { value: "1m-3m", label: "₦1,000,000 – ₦3,000,000" },
    { value: "above-3m", label: "Above ₦3,000,000" },
    { value: "undecided", label: "I haven't decided yet" },
  ];

  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-widest text-gold mb-2">
        Step 05 / Project Planning
      </p>

      <h2 className="text-2xl font-semibold text-white mb-2">
        Let&apos;s talk about timing and budget.
      </h2>

      <p className="text-sm text-neutral-400 mb-8">
        A clear idea of your expected timeline and budget helps us understand how to approach the project.
      </p>

      <div className="flex flex-col gap-5">
        <fieldset>
          <legend className="block font-sans text-sm font-medium text-neutral-300 mb-3">
            When would you ideally like the website to be ready?
          </legend>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {timelines.map((item) => (
              <label
                key={item.value}
                className="flex items-center gap-3 p-3.5 rounded-lg border border-neutral-800 bg-neutral-900/40 hover:border-neutral-700 has-[:checked]:border-gold has-[:checked]:bg-neutral-900/80 cursor-pointer transition-colors"
              >
                <input
                  type="radio"
                  name="timeline"
                  value={item.value}
                  checked={answers.timeline === item.value}
                  onChange={(e) => updateAnswers("timeline", e.target.value)}
                  className="accent-gold w-4 h-4 shrink-0"
                />
                <span className="text-sm text-neutral-300">{item.label}</span>
              </label>
            ))}
          </div>
          {errors?.timeline && (
            <p role="alert" className="text-xs text-red-400 mt-2">
              {errors.timeline}
            </p>
          )}
        </fieldset>

        <div className="pt-1">
          <label
            htmlFor="deadline"
            className="block font-sans text-sm font-medium text-neutral-300 mb-2"
          >
            Is there a specific date or event the website needs to be ready for?
          </label>
          <input
            type="text"
            id="deadline"
            name="deadline"
            placeholder="e.g. Product launch, 15 March 2027"
            className="apex-input w-full"
            value={answers.deadline}
            onChange={(e) => updateAnswers("deadline", e.target.value)}
          />
          <p className="text-xs text-neutral-500 mt-1.5">
            Optional.
          </p>
        </div>

        <fieldset className="pt-1">
          <legend className="block font-sans text-sm font-medium text-neutral-300 mb-3">
            What budget range have you set aside for this project?
          </legend>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {budgets.map((budget) => (
              <label
                key={budget.value}
                className={`flex items-center gap-3 p-3.5 rounded-lg border border-neutral-800 bg-neutral-900/40 hover:border-neutral-700 has-[:checked]:border-gold has-[:checked]:bg-neutral-900/80 cursor-pointer transition-colors ${
                  budget.value === "undecided" ? "sm:col-span-2" : ""
                }`}
              >
                <input
                  type="radio"
                  name="budget"
                  value={budget.value}
                  checked={answers.budget === budget.value}
                  onChange={(e) => updateAnswers("budget", e.target.value)}
                  className="accent-gold w-4 h-4 shrink-0"
                />
                <span className="text-sm text-neutral-300">{budget.label}</span>
              </label>
            ))}
          </div>
          {errors?.budget && (
            <p role="alert" className="text-xs text-red-400 mt-2">
              {errors.budget}
            </p>
          )}
        </fieldset>

        <div>
          <label
            htmlFor="planningNotes"
            className="block font-sans text-sm font-medium text-neutral-300 mb-2"
          >
            Is there anything else we should consider when planning this project?
          </label>
          <textarea
            id="planningNotes"
            name="planningNotes"
            rows={4}
            placeholder="Any timing, budget or planning details..."
            className="apex-input w-full resize-none"
            value={answers.planningNotes}
            onChange={(e) => updateAnswers("planningNotes", e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
