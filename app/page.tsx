'use client';
import { useState } from "react";

export default function HomePage() { 
const [currentStep, setCurrentStep] = useState(1);

  const steps = [
    'About the business',
    'What the site must do',
    'Who it is for',
    'Content readiness',
    'Timeline and budget',
    'Final summary',
  ];

  return (
    <main className="min-h-screen flex">
      <div className="w-full grid grid-cols-1 grid-rows-[auto_1fr] md:grid-rows-1 md:grid-cols-12 gap-4 md:gap-6 bg-[#0a0a0d] p-4 md:p-6">
        <aside className="apex-glow text-center md:text-left md:col-span-4 rounded-2xl bg-[#111115] border border-neutral-800 p-5 md:p-8 flex flex-col justify-between">
          <div>
            <p className="text-1xs uppercase font-bold tracking-widest text-[#C8A96E] mb-2">
              Apex Code Studio
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-white mb-2">
              Website Brief
            </h1>
            <p className="text-sm text-neutral-400 leading-relaxed mb-8">
              Six quick steps to tell us what your website needs.
            </p>

            <ol className="flex flex-row justify-center md:justify-start md:flex-col gap-6 md:gap-7">
              {steps.map((title, index) => {
                const stepNumber = index + 1;
                const isActive = stepNumber === currentStep; 

                return (
                  <li key={title} className="flex items-center gap-3">
                    <span
                      className={`w-10 h-10 md:w-8 md:h-8 rounded-full font-mono text-xs flex items-center justify-center border ${
                        isActive
                          ? 'bg-[#C8A96E] text-[#08080a] border-[#C8A96E] font-bold'
                          : 'border-neutral-700 text-neutral-500'
                      }`}
                    >
                      {stepNumber}
                    </span>
                    <span
                      className={`hidden md:inline text-sm ${
                        isActive ? 'text-white font-medium' : 'text-neutral-500'
                      }`}
                    >
                      {title}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>

          <p className="text-xs text-[#C8A96E] mt-8 pt-4 border-t border-neutral-800">
            STEP {String(currentStep).padStart(2, "0")} OF 06
          </p>
        </aside>


        <section className="rounded-2xl md:col-span-8 apex-glow p-6 md:p-10 flex flex-col justify-between min-h-[480px]">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#C8A96E] mb-2">
              Step {String(currentStep).padStart(2, "0")}
            </p>

            <h2 className="text-2xl font-semibold text-white mb-2">
              About your business
            </h2>
            <p className="text-sm text-neutral-400 mb-8">
              Tell us what your business does and who you serve.
            </p>
            <div className="flex flex-col gap-5">
              <div>
                <label htmlFor="businessName" className="block font-sans text-sm font-medium text-neutral-300 mb-2">
                  Business Name
                </label>
                <input
                  id="businessName"
                  type="text"
                  placeholder="e.g. Eko Roast Coffee"
                  className="apex-input"
                />
              </div>

              <div>
                <label htmlFor="about" className="block font-sans text-sm font-medium text-neutral-300 mb-2">
                  What does your business do?
                </label>
                <textarea
                  id="about"
                  rows={7}
                  placeholder="Describe your products or services in plain English."
                  className="apex-input resize-none"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-6 mt-8 border-t border-neutral-800">
            <button 
              type="button"  
              disabled={currentStep === 1}
              onClick={() => setCurrentStep(currentStep - 1)}
              className="apex-btn-secondary uppercase">
              Previous
            </button>

            <button 
              type="button" 
              onClick={() => setCurrentStep(Math.min(currentStep + 1, steps.length))}
              className="apex-btn-primary uppercase"
             >
              Next
            </button>
          </div>

        </section>
      </div>
    </main>
  );
}
