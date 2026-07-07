'use client';

import { useMemo, useState } from 'react';

const steps = [
  'Company details',
  'Pipeline targets',
  'Launch timing'
] as const;

export function LeadCaptureForm() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    monthlyTarget: '',
    timing: ''
  });

  const progress = useMemo(() => ((step + 1) / steps.length) * 100, [step]);

  const updateField = (field: keyof typeof formState, value: string) => {
    setFormState((current) => ({ ...current, [field]: value }));
  };

  const nextStep = () => setStep((current) => Math.min(current + 1, steps.length - 1));
  const prevStep = () => setStep((current) => Math.max(current - 1, 0));

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="border-2 border-black bg-white p-8 shadow-brutal">
        <p className="font-mono text-sm uppercase tracking-[0.35em] text-[#4d4d4d]">Request received</p>
        <h3 className="mt-4 max-w-xl text-3xl font-black uppercase tracking-tighter text-black">
          We will review your pipeline goals and reply with a direct next step.
        </h3>
      </div>
    );
  }

  return (
    <form className="border-2 border-black bg-white p-6 shadow-brutal md:p-8" onSubmit={handleSubmit}>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-[#4d4d4d]">Step {step + 1}</p>
          <h3 className="mt-2 text-2xl font-black uppercase tracking-tighter text-black md:text-3xl">
            {steps[step]}
          </h3>
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#4d4d4d]">
          {progress.toFixed(0)}%
        </p>
      </div>

      <div className="mt-5 h-2 border-2 border-black bg-[#f5f5f5]">
        <div className="h-full bg-black" style={{ width: `${progress}%` }} />
      </div>

      <div className="mt-8 space-y-4">
        {step === 0 && (
          <>
            <Field label="Full name" value={formState.name} onChange={(value) => updateField('name', value)} />
            <Field label="Work email" type="email" value={formState.email} onChange={(value) => updateField('email', value)} />
            <Field label="Company" value={formState.company} onChange={(value) => updateField('company', value)} />
          </>
        )}

        {step === 1 && (
          <>
            <Field label="Monthly meetings target" value={formState.monthlyTarget} onChange={(value) => updateField('monthlyTarget', value)} />
            <div>
              <label className="mb-2 block font-mono text-xs uppercase tracking-[0.3em] text-[#4d4d4d]">Primary motion</label>
              <select
                className="w-full border-2 border-black bg-white px-4 py-3 font-mono text-sm text-black outline-none transition focus:bg-[#f5f5f5]"
                value={formState.timing}
                onChange={(event) => updateField('timing', event.target.value)}
              >
                <option value="">Select one</option>
                <option value="booked">Booked meetings</option>
                <option value="pipeline">Qualified pipeline</option>
                <option value="replies">Reply volume</option>
              </select>
            </div>
          </>
        )}

        {step === 2 && (
          <div className="border-2 border-black bg-[#f5f5f5] p-4 font-mono text-sm text-[#1a1a1a]">
            Launch in the next 30 days, need a clean system, and want an operator who speaks revenue, not hype.
          </div>
        )}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        {step > 0 ? (
          <button
            type="button"
            onClick={prevStep}
            className="border-2 border-black bg-white px-5 py-3 font-mono text-xs uppercase tracking-[0.3em] text-black transition hover:bg-black hover:text-white"
          >
            Back
          </button>
        ) : null}

        {step < steps.length - 1 ? (
          <button
            type="button"
            onClick={nextStep}
            className="border-2 border-black bg-black px-5 py-3 font-mono text-xs uppercase tracking-[0.3em] text-white transition hover:bg-white hover:text-black"
          >
            Continue
          </button>
        ) : (
          <button
            type="submit"
            className="border-2 border-black bg-black px-5 py-3 font-mono text-xs uppercase tracking-[0.3em] text-white transition hover:bg-white hover:text-black"
          >
            Submit
          </button>
        )}
      </div>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  type = 'text'
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-2 block font-mono text-xs uppercase tracking-[0.3em] text-[#4d4d4d]">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full border-2 border-black bg-white px-4 py-3 font-mono text-sm text-black outline-none transition placeholder:text-[#7a7a7a] focus:bg-[#f5f5f5]"
      />
    </div>
  );
}
