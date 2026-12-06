'use client';

import { useState, useEffect, useRef } from 'react';
import StepOne from './components/steps/StepOne';
import StepTwo from './components/steps/StepTwo';
import StepThree from './components/steps/StepThree';
import StepFour from './components/steps/StepFour';
import StepFive from './components/steps/StepFive';
import StepSix from './components/steps/StepSix';

export interface BriefAnswers {
  businessName: string;
  businessDescription: string;
  businessOfferings: string;
  websiteStatus: string;
  websiteUrl: string;
  websiteFeatures: string[];
  additionalFeatures: string;
  referenceWebsite: string;
  targetAudience: string;
  audienceLocation: string;
  visitorOutcome: string;
  availableMaterials: string[];
  contentAssistance: string;
  contentNotes: string;
  timeline: string;
  deadline: string;
  budget: string;
  planningNotes: string;
}

export type StepProps = {
  answers: BriefAnswers;
  updateAnswers: <K extends keyof BriefAnswers>(
    field: K,
    value: BriefAnswers[K]
  ) => void;
  errors: Record<string, string>;
};

const initialAnswers: BriefAnswers = {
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

const steps = [
  'Business Details',
  'Website Requirements',
  'Target Audience',
  'Content & Materials',
  'Timeline & Budget',
  'Review Your Brief',
];

export default function HomePage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] =
    useState<BriefAnswers>(initialAnswers);
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);

  const [errors, setErrors] =
    useState<Record<string, string>>({});
    const [isSubmitted, setIsSubmitted] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false); 
  const [draftError, setDraftError] = useState('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('apex_brief_draft');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (!parsed || typeof parsed !== 'object') {
          throw new Error('Damaged draft');
        }
        setAnswers({ ...initialAnswers, ...parsed.answers });
        setCurrentStep(parsed.currentStep || 1);
      }
    } catch {
      localStorage.removeItem('apex_brief_draft');
      setDraftError(
        'Your previously saved draft could not be read, so we started a fresh form.'
      );
    }
    setHasLoaded(true);
  }, []);

  useEffect(() => {
    if (!hasLoaded) return; 
    localStorage.setItem(
      'apex_brief_draft',
      JSON.stringify({ answers, currentStep })
    );
  }, [answers, currentStep, hasLoaded]);


  
  const updateAnswers = <K extends keyof BriefAnswers,>(
    field: K,
    value: BriefAnswers[K]
  ) => {
    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [field]: value,
    }));

    setErrors((previousErrors) => ({
      ...previousErrors,
      [field]: '',
    }));
  };

  const validateStep = (step: number) => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!answers.businessName.trim()) {
        newErrors.businessName = 'Please enter your business name.';
      }

      if (!answers.businessDescription.trim()) {
        newErrors.businessDescription =
          'Please describe your business.';
      }

      if (!answers.websiteStatus.trim()) {
        newErrors.websiteStatus =
          'Please select your current website status.';
      }
    }

    if (step === 2) {
      if (answers.websiteFeatures.length === 0) {
        newErrors.websiteFeatures =
          'Please select at least one website feature.';
      }
    }

    if (step === 3) {
      if (!answers.targetAudience.trim()) {
        newErrors.targetAudience =
          'Please describe your target audience.';
      }

      if (!answers.audienceLocation.trim()) {
        newErrors.audienceLocation =
          'Please enter your audience location.';
      }
    }

    if (step === 4) {
      if (!answers.contentAssistance.trim()) {
        newErrors.contentAssistance =
          'Please select the type of content assistance you need.';
      }
    }

    if (step === 5) {
      if (!answers.timeline.trim()) {
        newErrors.timeline =
          'Please select your preferred timeline.';
      }

      if (!answers.budget.trim()) {
        newErrors.budget =
          'Please select your estimated budget.';
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

    const focusStepHeading = () => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
    requestAnimationFrame(() => {
      stepHeadingRef.current?.focus({ preventScroll: true });
    });
  };

  const handleNext = () => {
    if (!validateStep(currentStep)) {
      return;
    }

    if (currentStep < 6) {
      setCurrentStep((previousStep) => previousStep + 1);
      focusStepHeading();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep((previousStep) => previousStep - 1);
      setErrors({});
      focusStepHeading();
    }
  };

  const goToStep = (step: number) => {
    if (step >= 1 && step <= 5) {
      setCurrentStep(step);
      setErrors({});
      focusStepHeading();
    }
  };

  const handleSubmit = () => {
    console.log('Completed project brief:', answers);
    setIsSubmitted(true);
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };


  const progress = (currentStep / 6) * 100;

  return (
    <main className="min-h-screen bg-background text-white">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col lg:flex-row">

        <aside className="apex-glow w-full border-b border-white/10 p-6 lg:sticky lg:top-0 lg:h-screen lg:w-[300px] lg:border-b-0 lg:border-r lg:p-8">

          <div className="mb-10">
            <h1 className="text-xl font-semibold tracking-wide">
              APEX <span className="text-gold">CODE STUDIO</span>
            </h1>

            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-white/40">
              Project enquiry
            </p>
          </div>

          <div className="mb-8">
            <p className="mb-2 text-xs uppercase tracking-widest text-white/40">
              Your progress
            </p>

            <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gold transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="mt-2 text-sm text-white/50">
              Step {currentStep} of 6
            </p>
          </div>

          <nav aria-label="Project brief steps">
            <ol className="flex flex-row justify-between gap-2 lg:flex-col lg:justify-start lg:gap-5">
              {steps.map((step, index) => {
                const stepNumber = index + 1;
                const isActive = currentStep === stepNumber;
                const isCompleted = currentStep > stepNumber;

                return (
                  <li key={step}>
                    <div
                      className={`flex items-center gap-3 ${
                        isActive
                          ? 'text-gold'
                          : isCompleted
                            ? 'text-white/70'
                            : 'text-white/30'
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 text-sm lg:h-8 lg:w-8 lg:text-xs shrink-0 items-center justify-center rounded-full border ${
                          isActive
                            ? 'border-gold bg-gold/10'
                            : isCompleted
                              ? 'border-gold bg-gold text-background'
                              : 'border-white/20'
                        }`}
                      >
                        {isCompleted ? '✓' : stepNumber}
                      </span>

                      <span className="text-sm hidden lg:inline">{step}</span>
                    </div>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="mt-10 hidden border-t border-white/10 pt-6 lg:block">
            <p className="text-xs leading-6 text-white/40">
              Tell us about your project. The more we understand your
              ideas, the better we can help bring them to life.
            </p>
          </div>
        </aside>

        
        <section className="flex-1 px-5 py-10 sm:px-10 lg:px-16 lg:py-16">
         {draftError && (
            <div
              role="alert"
              className="mb-6 flex items-center justify-between gap-4 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300"
            >
              <span>{draftError}</span>
              <button
                type="button"
                onClick={() => setDraftError('')}
                className="font-mono uppercase tracking-wider text-red-200 hover:text-white"
              >
                Dismiss
              </button>
            </div>
          )}

          {isSubmitted ? (
            <div className=" mx-auto flex min-h-[60vh] max-w-xl flex-col justify-center">
              <div className="apex-glow mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-gold text-2xl text-gold">
                ✓
              </div>
              <p className="mb-3 text-xs uppercase tracking-[0.25em] text-gold">
                Brief completed
              </p>
              <h2 className="mb-4 text-3xl font-semibold sm:text-4xl">
                You're all set.
              </h2>
              <p className="mb-8 leading-7 text-white/50">
                Your project brief is ready. You can copy it or share
                it with Apex Code Studio using the options on the
                previous screen.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsSubmitted(false);
                  setCurrentStep(6);
                }}
                className="w-fit rounded-md bg-gold px-6 py-3 text-sm font-medium text-background transition hover:bg-gold/80"
              >
                Back to your brief
              </button>
            </div>
          ) : (
            <>
              <div className="mb-10">
                <p className="mb-3 text-xs uppercase tracking-[0.25em] text-gold">
                  Project enquiry / 0{currentStep}
                </p>
                <h2
                  ref={stepHeadingRef}
                  tabIndex={-1}
                  className="mb-3 text-3xl font-semibold outline-none sm:text-4xl"
                >
                  {currentStep === 6
                    ? 'Review your project brief.'
                    : 'Let’s talk about your project.'}
                </h2>
                <p className="max-w-xl text-sm leading-7 text-white/50">
                  {currentStep === 6
                    ? 'Take a moment to review your answers before sharing your project brief.'
                    : 'A few details will help us understand your goals and what you have in mind.'}
                </p>
              </div>

              <div
                key={currentStep}
                className="apex-step-enter min-h-[350px]"
                aria-live="polite"
              >
                {currentStep === 1 && (
                  <StepOne
                    answers={answers}
                    updateAnswers={updateAnswers}
                    errors={errors}
                  />
                )}

                {currentStep === 2 && (
                  <StepTwo
                    answers={answers}
                    updateAnswers={updateAnswers}
                    errors={errors}
                  />
                )}

                {currentStep === 3 && (
                  <StepThree
                    answers={answers}
                    updateAnswers={updateAnswers}
                    errors={errors}
                  />
                )}

                {currentStep === 4 && (
                  <StepFour
                    answers={answers}
                    updateAnswers={updateAnswers}
                    errors={errors}
                  />
                )}

                {currentStep === 5 && (
                  <StepFive
                    answers={answers}
                    updateAnswers={updateAnswers}
                    errors={errors}
                  />
                )}

                {currentStep === 6 && (
                  <StepSix
                    answers={answers}
                    onEditStep={goToStep}
                  />
                )}
              </div>

              <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-6">
                <button
                  type="button"
                  onClick={handlePrevious}
                  disabled={currentStep === 1}
                  className="rounded-md border border-white/15 px-5 py-3 text-sm text-white/70 transition hover:border-white/40 hover:text-white disabled:cursor-not-allowed disabled:opacity-20"
                >
                  Previous
                </button>

                {currentStep < 6 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="rounded-md bg-gold px-7 py-3 text-sm font-medium text-background transition hover:bg-gold/80"
                  >
                    Continue
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="rounded-md bg-gold px-7 py-3 text-sm font-medium text-background transition hover:bg-gold/80"
                  >
                    Finish      
                  </button>
                )}
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
