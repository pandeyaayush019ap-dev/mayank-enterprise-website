"use client";

import { useId, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
} from "lucide-react";
import { productCategories } from "@/data/categories";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import {
  validateEnquiryPayload,
  type EnquiryFieldName,
  type EnquiryPayload,
  type EnquiryValidationErrors,
} from "@/lib/validation";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

interface EnquiryFormProps {
  defaultProductOrCategory?: string;
  compact?: boolean;
}

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "submitted"; referenceId: string }
  | {
      status: "needs_channel";
      message: string;
      whatsappUrl: string;
      mailtoUrl: string;
    }
  | { status: "error"; message: string };

export function EnquiryForm({
  defaultProductOrCategory = "",
  compact = false,
}: EnquiryFormProps) {
  const formId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");
  const [touched, setTouched] = useState<
    Partial<Record<EnquiryFieldName, boolean>>
  >({});
  const [values, setValues] = useState<EnquiryPayload>({
    name: "",
    companyName: "",
    phone: "",
    email: "",
    productOrCategory: defaultProductOrCategory,
    requirementDetails: "",
    website: "",
  });
  const [errors, setErrors] = useState<EnquiryValidationErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
  });

  const categorySuggestions = productCategories.map((c) => c.name);

  const validateSingleField = (
    field: EnquiryFieldName,
    nextValues: EnquiryPayload
  ) => {
    const result = validateEnquiryPayload(nextValues);
    setErrors((prev) => {
      const updated = { ...prev };
      if (result.errors[field]) {
        updated[field] = result.errors[field];
      } else {
        delete updated[field];
      }
      return updated;
    });

    if (result.errors[field]) {
      setLiveAnnouncement(result.errors[field] ?? "");
    }
  };

  const handleFieldChange = (field: EnquiryFieldName, nextValue: string) => {
    const nextValues = { ...values, [field]: nextValue };
    setValues(nextValues);

    if (errors[field]) {
      const result = validateEnquiryPayload(nextValues);
      if (!result.errors[field]) {
        setErrors((prev) => {
          const updated = { ...prev };
          delete updated[field];
          return updated;
        });
        setLiveAnnouncement("");
      }
    }
  };

  const handleFieldBlur = (field: EnquiryFieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    if (values[field].trim().length > 0 || touched[field]) {
      validateSingleField(field, values);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateEnquiryPayload(values);

    if (validation.isSpam) {
      setSubmitState({
        status: "error",
        message: "Submission blocked by automated spam filter.",
      });
      return;
    }

    if (!validation.valid) {
      setErrors(validation.errors);
      setTouched({
        name: true,
        companyName: true,
        phone: true,
        email: true,
        productOrCategory: true,
        requirementDetails: true,
      });

      const firstErrorField = (
        Object.keys(validation.errors) as EnquiryFieldName[]
      )[0];
      if (firstErrorField && formRef.current) {
        const el = formRef.current.querySelector<HTMLElement>(
          `[name="${firstErrorField}"]`
        );
        el?.focus();
      }
      setLiveAnnouncement(
        "Please fix the highlighted fields before submitting your enquiry."
      );
      return;
    }

    setErrors({});
    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });

      const body = (await response.json()) as {
        delivered?: boolean;
        referenceId?: string;
        code?: string;
        message?: string;
        errors?: EnquiryValidationErrors;
      };

      if (response.status === 400 && body.errors) {
        setErrors(body.errors);
        setSubmitState({
          status: "error",
          message: body.message ?? "Please review the highlighted fields.",
        });
        return;
      }

      if (response.ok && body.delivered) {
        setSubmitState({
          status: "submitted",
          referenceId: body.referenceId ?? "ENQ",
        });
        setValues({
          name: "",
          companyName: "",
          phone: "",
          email: "",
          productOrCategory: defaultProductOrCategory,
          requirementDetails: "",
          website: "",
        });
        setTouched({});
        return;
      }

      const customSummary = [
        `Hello Mayank Enterprise, I would like to request a quotation.`,
        `Name: ${validation.data.name}`,
        `Company: ${validation.data.companyName}`,
        `Phone: ${validation.data.phone}`,
        `Email: ${validation.data.email}`,
        `Product / Category: ${validation.data.productOrCategory}`,
        `Requirement: ${validation.data.requirementDetails}`,
      ].join("\n");

      const whatsappUrl = buildWhatsAppUrl({ customMessage: customSummary });
      const mailtoUrl = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
        `Industrial Enquiry — ${validation.data.productOrCategory} (${validation.data.companyName})`
      )}&body=${encodeURIComponent(customSummary)}`;

      if (body.code === "EMAIL_PROVIDER_NOT_CONFIGURED") {
        setSubmitState({
          status: "needs_channel",
          message:
            body.message ??
            "Automated email delivery awaits server mail credentials. Your enquiry has been validated—send it directly via WhatsApp or your email app below.",
          whatsappUrl,
          mailtoUrl,
        });
        return;
      }

      setSubmitState({
        status: "error",
        message:
          body.message ??
          "We could not transmit your enquiry right now. Please try WhatsApp or phone.",
      });
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Network error while sending your enquiry. Please retry or connect via WhatsApp.",
      });
    }
  };

  const fieldId = (name: EnquiryFieldName) => `${formId}-${name}`;
  const errorId = (name: EnquiryFieldName) => `${formId}-${name}-error`;
  const hintId = (name: EnquiryFieldName) => `${formId}-${name}-hint`;

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={`${formId}-heading`}
      className="space-y-6"
    >
      <div className="sr-only" aria-live="polite">
        {liveAnnouncement}
      </div>

      <div className="border-b border-[#11112D]/12 pb-4">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B287F]">
          Request for Quotation (RFQ)
        </p>
        <h3
          id={`${formId}-heading`}
          className="mt-1 font-heading text-xl font-extrabold text-[#11112D] sm:text-2xl"
        >
          Send Your Supply Requirement
        </h3>
      </div>

      {/* Honeypot anti-spam field */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor={`${formId}-website`}>Website</label>
        <input
          id={`${formId}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, website: e.target.value }))
          }
        />
      </div>

      {/* Section 01: Buyer Details */}
      <div className="space-y-4">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4A4A68]">
          01 / Your Details
        </p>

        <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={fieldId("name")}
              className="text-xs font-bold uppercase tracking-wider text-[#11112D]"
            >
              Full Name{" "}
              <span aria-hidden="true" className="text-[#6B287F]">
                *
              </span>
            </label>
            <input
              id={fieldId("name")}
              name="name"
              type="text"
              required
              autoComplete="name"
              enterKeyHint="next"
              value={values.name}
              onChange={(e) => handleFieldChange("name", e.target.value)}
              onBlur={() => handleFieldBlur("name")}
              aria-invalid={errors.name ? "true" : "false"}
              aria-describedby={errors.name ? errorId("name") : undefined}
              className="enquiry-control w-full rounded-[2px] border border-[#11112D]/25 bg-[#F7F5FA] px-3.5 py-2.5 text-sm text-[#11112D] placeholder:text-slate-400"
              placeholder="e.g., Rajesh Patel"
            />
            {errors.name ? (
              <p
                id={errorId("name")}
                className="flex items-start gap-1.5 text-xs font-medium text-red-700"
              >
                <AlertCircle
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span>Error: {errors.name}</span>
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={fieldId("companyName")}
              className="text-xs font-bold uppercase tracking-wider text-[#11112D]"
            >
              Company Name{" "}
              <span aria-hidden="true" className="text-[#6B287F]">
                *
              </span>
            </label>
            <input
              id={fieldId("companyName")}
              name="companyName"
              type="text"
              required
              autoComplete="organization"
              enterKeyHint="next"
              value={values.companyName}
              onChange={(e) => handleFieldChange("companyName", e.target.value)}
              onBlur={() => handleFieldBlur("companyName")}
              aria-invalid={errors.companyName ? "true" : "false"}
              aria-describedby={
                errors.companyName ? errorId("companyName") : undefined
              }
              className="enquiry-control w-full rounded-[2px] border border-[#11112D]/25 bg-[#F7F5FA] px-3.5 py-2.5 text-sm text-[#11112D] placeholder:text-slate-400"
              placeholder="e.g., Apex Manufacturing Pvt. Ltd."
            />
            {errors.companyName ? (
              <p
                id={errorId("companyName")}
                className="flex items-start gap-1.5 text-xs font-medium text-red-700"
              >
                <AlertCircle
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span>Error: {errors.companyName}</span>
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={fieldId("phone")}
              className="text-xs font-bold uppercase tracking-wider text-[#11112D]"
            >
              Phone / WhatsApp{" "}
              <span aria-hidden="true" className="text-[#6B287F]">
                *
              </span>
            </label>
            <span id={hintId("phone")} className="text-xs text-[#4A4A68]">
              10–15 digits, e.g., +91 98765 43210
            </span>
            <input
              id={fieldId("phone")}
              name="phone"
              type="tel"
              inputMode="tel"
              required
              autoComplete="tel"
              enterKeyHint="next"
              value={values.phone}
              onChange={(e) => handleFieldChange("phone", e.target.value)}
              onBlur={() => handleFieldBlur("phone")}
              aria-invalid={errors.phone ? "true" : "false"}
              aria-describedby={
                errors.phone
                  ? `${hintId("phone")} ${errorId("phone")}`
                  : hintId("phone")
              }
              className="enquiry-control w-full rounded-[2px] border border-[#11112D]/25 bg-[#F7F5FA] px-3.5 py-2.5 text-sm text-[#11112D] placeholder:text-slate-400"
              placeholder="+91 98765 43210"
            />
            {errors.phone ? (
              <p
                id={errorId("phone")}
                className="flex items-start gap-1.5 text-xs font-medium text-red-700"
              >
                <AlertCircle
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span>Error: {errors.phone}</span>
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={fieldId("email")}
              className="text-xs font-bold uppercase tracking-wider text-[#11112D]"
            >
              Business Email{" "}
              <span aria-hidden="true" className="text-[#6B287F]">
                *
              </span>
            </label>
            <span id={hintId("email")} className="text-xs text-[#4A4A68]">
              Format: name@company.com
            </span>
            <input
              id={fieldId("email")}
              name="email"
              type="email"
              required
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="next"
              value={values.email}
              onChange={(e) => handleFieldChange("email", e.target.value)}
              onBlur={() => handleFieldBlur("email")}
              aria-invalid={errors.email ? "true" : "false"}
              aria-describedby={
                errors.email
                  ? `${hintId("email")} ${errorId("email")}`
                  : hintId("email")
              }
              className="enquiry-control w-full rounded-[2px] border border-[#11112D]/25 bg-[#F7F5FA] px-3.5 py-2.5 text-sm text-[#11112D] placeholder:text-slate-400"
              placeholder="procurement@company.com"
            />
            {errors.email ? (
              <p
                id={errorId("email")}
                className="flex items-start gap-1.5 text-xs font-medium text-red-700"
              >
                <AlertCircle
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span>Error: {errors.email}</span>
              </p>
            ) : null}
          </div>
        </div>
      </div>

      {/* Section 02: Requirement & Scope */}
      <div className="space-y-4 border-t border-[#11112D]/12 pt-5">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4A4A68]">
          02 / Supply Specification
        </p>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={fieldId("productOrCategory")}
            className="text-xs font-bold uppercase tracking-wider text-[#11112D]"
          >
            Product / Vertical{" "}
            <span aria-hidden="true" className="text-[#6B287F]">
              *
            </span>
          </label>
          <span
            id={hintId("productOrCategory")}
            className="text-xs text-[#4A4A68]"
          >
            Select a vertical or enter specific items
          </span>
          <input
            id={fieldId("productOrCategory")}
            name="productOrCategory"
            type="text"
            list={`${formId}-categories`}
            required
            enterKeyHint="next"
            value={values.productOrCategory}
            onChange={(e) =>
              handleFieldChange("productOrCategory", e.target.value)
            }
            onBlur={() => handleFieldBlur("productOrCategory")}
            aria-invalid={errors.productOrCategory ? "true" : "false"}
            aria-describedby={
              errors.productOrCategory
                ? `${hintId("productOrCategory")} ${errorId("productOrCategory")}`
                : hintId("productOrCategory")
            }
            className="enquiry-control w-full rounded-[2px] border border-[#11112D]/25 bg-[#F7F5FA] px-3.5 py-2.5 text-sm text-[#11112D] placeholder:text-slate-400"
            placeholder="e.g., Welding Consumables / Industrial Valves"
          />
          <datalist id={`${formId}-categories`}>
            {categorySuggestions.map((category) => (
              <option key={category} value={category} />
            ))}
          </datalist>
          {errors.productOrCategory ? (
            <p
              id={errorId("productOrCategory")}
              className="flex items-start gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle
                className="mt-0.5 h-3.5 w-3.5 shrink-0"
                aria-hidden="true"
              />
              <span>Error: {errors.productOrCategory}</span>
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={fieldId("requirementDetails")}
            className="text-xs font-bold uppercase tracking-wider text-[#11112D]"
          >
            Requirement Details{" "}
            <span aria-hidden="true" className="text-[#6B287F]">
              *
            </span>
          </label>
          <span
            id={hintId("requirementDetails")}
            className="text-xs text-[#4A4A68]"
          >
            Include item list, approximate quantities, sizes/grades, and
            delivery location
          </span>
          <textarea
            id={fieldId("requirementDetails")}
            name="requirementDetails"
            rows={compact ? 3 : 4}
            required
            value={values.requirementDetails}
            onChange={(e) =>
              handleFieldChange("requirementDetails", e.target.value)
            }
            onBlur={() => handleFieldBlur("requirementDetails")}
            aria-invalid={errors.requirementDetails ? "true" : "false"}
            aria-describedby={
              errors.requirementDetails
                ? `${hintId("requirementDetails")} ${errorId("requirementDetails")}`
                : hintId("requirementDetails")
            }
            className="enquiry-control w-full rounded-[2px] border border-[#11112D]/25 bg-[#F7F5FA] px-3.5 py-2.5 text-sm text-[#11112D] placeholder:text-slate-400"
            placeholder="Specify quantities, preferred grades, and target delivery schedule..."
          />
          {errors.requirementDetails ? (
            <p
              id={errorId("requirementDetails")}
              className="flex items-start gap-1.5 text-xs font-medium text-red-700"
            >
              <AlertCircle
                className="mt-0.5 h-3.5 w-3.5 shrink-0"
                aria-hidden="true"
              />
              <span>Error: {errors.requirementDetails}</span>
            </p>
          ) : null}
        </div>
      </div>

      {/* Status notices */}
      {submitState.status === "submitted" ? (
        <div
          role="status"
          className="border border-emerald-700/30 bg-emerald-50 p-4 text-sm text-emerald-950"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">
                Enquiry Submitted (Ref: {submitState.referenceId})
              </p>
              <p className="mt-1 text-emerald-900">
                Thank you. Our team at Mayank Enterprise has received your
                enquiry and will respond with pricing and availability.
              </p>
            </div>
          </div>
        </div>
      ) : null}

      {submitState.status === "needs_channel" ? (
        <div
          role="status"
          className="border border-[#6B287F]/35 bg-[#F7F5FA] p-4 text-sm text-[#11112D]"
        >
          <p className="font-semibold text-[#42115D]">
            Enquiry Validated — Complete Dispatch via Direct Channel
          </p>
          <p className="mt-1.5 leading-relaxed text-[#4A4A68]">
            {submitState.message}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={submitState.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-[2px] bg-[#1F8A4C] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#19723E]"
            >
              <span>Send Enquiry on WhatsApp</span>
            </a>
            <a
              href={submitState.mailtoUrl}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-[2px] border border-[#11112D]/25 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#11112D] transition-colors hover:border-[#42115D]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Open in Email App</span>
            </a>
          </div>
        </div>
      ) : null}

      {submitState.status === "error" ? (
        <div
          role="alert"
          className="border border-red-700/30 bg-red-50 p-4 text-sm text-red-900"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-red-700"
              aria-hidden="true"
            />
            <p>{submitState.message}</p>
          </div>
        </div>
      ) : null}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={submitState.status === "submitting"}
          className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-[2px] bg-[#42115D] px-6 py-3 text-sm font-bold tracking-wide text-white transition-colors hover:bg-[#6B287F] disabled:cursor-not-allowed disabled:opacity-65"
        >
          {submitState.status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Validating &amp; Submitting...</span>
            </>
          ) : (
            <>
              <span>Send Request for Quote</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>

        <WhatsAppButton
          productName={values.productOrCategory || undefined}
          label="Quick WhatsApp"
          variant="outline"
          size="lg"
          className="rounded-[2px]"
        />
      </div>
    </form>
  );
}
