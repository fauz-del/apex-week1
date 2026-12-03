import type { BriefAnswers } from "@/app/page"; 

type StepProps = {
  answers: BriefAnswers;
  updateAnswers: <K extends keyof BriefAnswers>(
    field: K,
    value: BriefAnswers[K]
  ) => void;
  errors?: Record<string, string>;
};

export default function StepFour({ 
  answers, updateAnswers, errors }: StepProps) {
  const materials = [
    "Logo and brand assets",
    "Brand colours, fonts or guidelines",
    "Product or service images",
    "Written content and descriptions",
    "Videos or other media",
    "Testimonials or customer reviews",
  ];

  const assistanceOptions = [
    { value: "yes", label: "Yes, I'll need some assistance." },
    { value: "no", label: "No, I can provide everything." },
    { value: "unsure", label: "I'm not sure yet." },
  ];

  const toggleMaterial = (material: string) => {
    const updated = answers.availableMaterials.includes(material)
      ? answers.availableMaterials.filter((item) => item !== material)
      : [...answers.availableMaterials, material];
    updateAnswers("availableMaterials", updated);
  };

  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-widest text-gold mb-2">
        Step 04 / Content Readiness
      </p>

      <h2 className="text-2xl font-semibold text-white mb-2">
        What do you already have ready?
      </h2>

      <p className="text-sm text-neutral-400 mb-8">
        A website needs more than a layout. Let us know which materials you already have and where you might need support.
      </p>

      <div className="flex flex-col gap-5">
        <fieldset>
          <legend className="block font-sans text-sm font-medium text-neutral-300 mb-1">
            Which of these materials do you currently have?
          </legend>

          <p className="text-xs text-neutral-500 mb-3">
            Select everything that applies.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {materials.map((material) => (
              <label
                key={material}
                className="flex items-start gap-3 p-3.5 rounded-lg border border-neutral-800 bg-neutral-900/40 hover:border-neutral-700 has-[:checked]:border-gold has-[:checked]:bg-neutral-900/80 cursor-pointer transition-colors"
              >
                <input
                  type="checkbox"
                  name="availableMaterials"
                  value={material}
                  checked={answers.availableMaterials.includes(material)}
                  onChange={() => toggleMaterial(material)}
                  className="accent-gold w-4 h-4 mt-0.5 shrink-0"
                />
                <span className="text-sm text-neutral-300 leading-snug">
                  {material}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="pt-1">
          <legend className="block font-sans text-sm font-medium text-neutral-300 mb-3">
            Will you need help preparing any of these materials?
          </legend>

          <div className="flex flex-col gap-2.5">
            {assistanceOptions.map((option) => (
              <label
                key={option.value}
                className="flex items-center gap-3 p-3.5 rounded-lg border border-neutral-800 bg-neutral-900/40 hover:border-neutral-700 has-[:checked]:border-gold has-[:checked]:bg-neutral-900/80 cursor-pointer transition-colors"
              >
                <input
                  type="radio"
                  name="contentAssistance"
                  value={option.value}
                  checked={answers.contentAssistance === option.value}
                  onChange={(e) => updateAnswers("contentAssistance", e.target.value)}
                  className="accent-gold w-4 h-4 shrink-0"
                />
                <span className="text-sm text-neutral-300">
                  {option.label}
                </span>
              </label>
            ))}
          </div>
          {errors?.contentAssistance && (
            <p role="alert" className="text-xs text-red-400 mt-2">
              {errors.contentAssistance}
            </p>
          )}
        </fieldset>

        <div>
          <label
            htmlFor="contentNotes"
            className="block font-sans text-sm font-medium text-neutral-300 mb-2"
          >
            Is there anything else about your content or brand that we should know?
          </label>
          <textarea
            id="contentNotes"
            name="contentNotes"
            rows={4}
            placeholder="Share any details that might help us plan the project..."
            className="apex-input w-full resize-none"
            value={answers.contentNotes}
            onChange={(e) => updateAnswers("contentNotes", e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
