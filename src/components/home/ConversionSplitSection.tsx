"use client";

import { useState } from "react";
import { Minus, Phone, Plus } from "lucide-react";
import { siteConfig } from "@/config/site";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

const PROCUREMENT_STEPS = [
  {
    code: "01",
    title: "Share your requirement",
    description:
      "Send your product list, required sizes, or plant maintenance scope via the form or WhatsApp.",
  },
  {
    code: "02",
    title: "Stock & specification check",
    description:
      "Our desk confirms ready-stock availability, brand options, and applicable lead times.",
  },
  {
    code: "03",
    title: "GST quotation & dispatch",
    description:
      "Receive a transparent GST-compliant quotation followed by scheduled GIDC or regional dispatch.",
  },
];

const OPERATIONAL_FAQS = [
  {
    q: "Do you handle both urgent single-item orders and monthly contract supply?",
    a: "Yes. We fulfill immediate ready-stock requirements as well as recurring monthly MRO rate contracts and project bulk lots against purchase orders.",
  },
  {
    q: "Are technical specifications and brand options shared before ordering?",
    a: "Yes. Share your required product category, grade, or application and we provide confirmed brand options and specifications alongside your quotation.",
  },
  {
    q: "Do you issue GST-compliant invoices for corporate and factory accounts?",
    a: "Yes. Transparent GST invoicing is standard across all B2B industrial and contractor supplies.",
  },
  {
    q: "What is the fastest way to check immediate stock availability in Vapi GIDC?",
    a: "Use the WhatsApp Enquiry button or call Mayank Pandey directly on +91 93273 19695 for rapid stock confirmation.",
  },
];

export function ConversionSplitSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="bg-[#11112D] py-16 text-white sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: 3-step expectation + Pre-enquiry FAQ (Voltline + Steelcraft fusion) */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#C59CE0]">
              05 / Start a Conversation
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Your Requirement. Our Prompt Quotation.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              No online checkout friction—every B2B enquiry goes straight to
              our procurement desk in GIDC Vapi for accurate pricing and stock
              confirmation.
            </p>

            {/* 3 Numbered Steps */}
            <ol className="mt-8 divide-y divide-white/12 border-y border-white/12">
              {PROCUREMENT_STEPS.map((step) => (
                <li key={step.code} className="flex items-start gap-4 py-4">
                  <span className="font-mono text-sm font-semibold text-[#C59CE0]">
                    {step.code}
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-300">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Direct Phone Contacts */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {siteConfig.contacts.map((person) => (
                <a
                  key={person.phoneDisplay}
                  href={person.phoneHref}
                  className="flex items-center gap-3 border border-white/15 bg-white/[0.04] p-3.5 transition-colors hover:border-[#8A55A5]"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#C59CE0]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-white">
                      {person.name}
                    </p>
                    <p className="font-mono text-xs text-slate-300">
                      {person.phoneDisplay}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Operational FAQ Accordion */}
            <div className="mt-9">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C59CE0]">
                Before You Enquire
              </p>
              <div className="mt-3 divide-y divide-white/12 border-y border-white/12">
                {OPERATIONAL_FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.q}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-3 py-3.5 text-left text-sm font-medium text-white hover:text-[#E5D3F2]"
                      >
                        <span>{item.q}</span>
                        {isOpen ? (
                          <Minus
                            className="h-4 w-4 shrink-0 text-[#C59CE0]"
                            aria-hidden="true"
                          />
                        ) : (
                          <Plus
                            className="h-4 w-4 shrink-0 text-[#C59CE0]"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                      {isOpen ? (
                        <p className="pb-4 text-xs leading-relaxed text-slate-300">
                          {item.a}
                        </p>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Elevated White Structured Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="border border-white/15 bg-white p-6 text-[#11112D] shadow-2xl sm:p-8">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
