'use client';

import { useEffect, useId, useState } from 'react';

interface EstimateFormProps {
  defaultProjectType?: string;
  compact?: boolean;
  onSuccess?: (code: string) => void;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  projectType: string;
  estimatedBudget: string;
  location: string;
  scopeSummary: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  phone: '',
  projectType: 'Commercial Build',
  estimatedBudget: '$2M – $10M',
  location: 'Denver Metro',
  scopeSummary: '',
};

function generateConfirmationCode() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `IW-${num}`;
}

export function EstimateForm({
  defaultProjectType,
  compact = false,
  onSuccess,
}: EstimateFormProps) {
  const baseId = useId();
  const [form, setForm] = useState<FormState>({
    ...INITIAL_FORM,
    projectType: defaultProjectType || INITIAL_FORM.projectType,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [confirmationCode, setConfirmationCode] = useState<string | null>(null);

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Enter a primary contact name.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid work or personal email address.';
    }
    if (!form.scopeSummary.trim() || form.scopeSummary.trim().length < 15) {
      nextErrors.scopeSummary = 'Share at least a short project scope (15+ characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const code = generateConfirmationCode();
    setConfirmationCode(code);
    onSuccess?.(code);
  };

  if (confirmationCode) {
    return (
      <div className="border border-[#2B3036] bg-[#1E2328] p-6 text-[#F4F3F0] sm:p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E6A44C]">
          Estimate Request Logged
        </p>
        <h3 className="mt-2 font-display text-3xl font-bold tracking-tight">
          Pre-Construction Review Scheduled
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#AEB5BD]">
          Our Denver estimating desk received your inquiry for{' '}
          <span className="font-medium text-[#F4F3F0]">{form.projectType}</span> in{' '}
          <span className="font-medium text-[#F4F3F0]">{form.location}</span>. A senior estimator
          will follow up within one business day.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border border-[#2B3036] bg-[#15181B] px-5 py-4">
          <div>
            <span className="block text-[11px] uppercase tracking-[0.1em] text-[#8B939C]">
              Reference Code
            </span>
            <span className="tabular-nums font-display text-2xl font-bold text-[#E6A44C]">
              {confirmationCode}
            </span>
          </div>
          <div className="text-right text-xs text-[#AEB5BD]">
            <span className="block">{form.fullName}</span>
            <span className="tabular-nums">{form.estimatedBudget}</span>
          </div>
        </div>

        <p className="mt-4 text-xs text-[#8B939C]">
          Demo note: submissions are validated client-side and generate an instant confirmation ID.
        </p>

        <button
          type="button"
          onClick={() => {
            setConfirmationCode(null);
            setForm({
              ...INITIAL_FORM,
              projectType: defaultProjectType || INITIAL_FORM.projectType,
            });
          }}
          className="mt-6 inline-flex h-10 items-center justify-center rounded-[2px] border border-[#3E454D] px-4 text-sm font-semibold text-[#F4F3F0] transition-colors hover:border-[#E6A44C]"
        >
          Submit Another Scope
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className={`grid gap-4 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'}`}>
        <div>
          <label
            htmlFor={`${baseId}-name`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-[#15181B]"
          >
            Full Name *
          </label>
          <input
            id={`${baseId}-name`}
            type="text"
            value={form.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            placeholder="Jordan Patel"
            className="h-11 w-full rounded-[2px] border border-[#CFCBC2] bg-[#FFFFFF] px-3.5 text-sm text-[#15181B] placeholder:text-[#787F87] focus:border-[#C77D20] focus:outline-none"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs font-medium text-[#B42318]">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${baseId}-email`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-[#15181B]"
          >
            Work Email *
          </label>
          <input
            id={`${baseId}-email`}
            type="email"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="name@company.com"
            className="h-11 w-full rounded-[2px] border border-[#CFCBC2] bg-[#FFFFFF] px-3.5 text-sm text-[#15181B] placeholder:text-[#787F87] focus:border-[#C77D20] focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-[#B42318]">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor={`${baseId}-type`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-[#15181B]"
          >
            Build Category
          </label>
          <select
            id={`${baseId}-type`}
            value={form.projectType}
            onChange={(e) => handleChange('projectType', e.target.value)}
            className="h-11 w-full rounded-[2px] border border-[#CFCBC2] bg-[#FFFFFF] px-3 text-sm text-[#15181B] focus:border-[#C77D20] focus:outline-none"
          >
            <option>Commercial Build</option>
            <option>Custom Residence</option>
            <option>Adaptive Reuse</option>
            <option>Pre-Construction Only</option>
          </select>
        </div>

        <div>
          <label
            htmlFor={`${baseId}-budget`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-[#15181B]"
          >
            Target Budget
          </label>
          <select
            id={`${baseId}-budget`}
            value={form.estimatedBudget}
            onChange={(e) => handleChange('estimatedBudget', e.target.value)}
            className="h-11 w-full rounded-[2px] border border-[#CFCBC2] bg-[#FFFFFF] px-3 text-sm text-[#15181B] focus:border-[#C77D20] focus:outline-none"
          >
            <option>Under $2M</option>
            <option>$2M – $10M</option>
            <option>$10M – $25M</option>
            <option>$25M+</option>
          </select>
        </div>

        <div>
          <label
            htmlFor={`${baseId}-location`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-[#15181B]"
          >
            Site Location
          </label>
          <input
            id={`${baseId}-location`}
            type="text"
            value={form.location}
            onChange={(e) => handleChange('location', e.target.value)}
            placeholder="Denver, CO"
            className="h-11 w-full rounded-[2px] border border-[#CFCBC2] bg-[#FFFFFF] px-3.5 text-sm text-[#15181B] placeholder:text-[#787F87] focus:border-[#C77D20] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor={`${baseId}-scope`}
          className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-[#15181B]"
        >
          Project Scope &amp; Target Schedule *
        </label>
        <textarea
          id={`${baseId}-scope`}
          rows={compact ? 3 : 4}
          value={form.scopeSummary}
          onChange={(e) => handleChange('scopeSummary', e.target.value)}
          placeholder="Approximate square footage, structural system or site conditions, and preferred ground-breaking window."
          className="w-full rounded-[2px] border border-[#CFCBC2] bg-[#FFFFFF] px-3.5 py-2.5 text-sm leading-relaxed text-[#15181B] placeholder:text-[#787F87] focus:border-[#C77D20] focus:outline-none"
        />
        {errors.scopeSummary && (
          <p className="mt-1 text-xs font-medium text-[#B42318]">{errors.scopeSummary}</p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <p className="text-xs text-[#5F666E]">
          Response within 1 business day · NDA available upon request
        </p>
        <button
          type="submit"
          className="inline-flex h-11 items-center justify-center rounded-[2px] bg-[#C77D20] px-6 text-sm font-semibold text-[#15181B] transition-colors hover:bg-[#D88C2C]"
        >
          Request Project Estimate
        </button>
      </div>
    </form>
  );
}

export function EstimateModal({
  open,
  onClose,
  defaultProjectType,
}: {
  open: boolean;
  onClose: () => void;
  defaultProjectType?: string;
}) {
  useEffect(() => {
    if (!open) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#15181B]/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="estimate-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto border border-[#D5D2CA] bg-[#F4F3F0] p-6 sm:p-8">
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-[#D5D2CA] pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8F540D]">
              Denver Estimating Desk
            </p>
            <h2
              id="estimate-modal-title"
              className="mt-1 font-display text-3xl font-bold tracking-tight text-[#15181B]"
            >
              Request a Project Estimate
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close estimate modal"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#D5D2CA] bg-[#FFFFFF] text-[#15181B] transition-colors hover:border-[#15181B]"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <EstimateForm compact defaultProjectType={defaultProjectType} />
      </div>
    </div>
  );
}
