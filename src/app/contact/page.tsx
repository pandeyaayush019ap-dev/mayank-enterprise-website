import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/PageHero";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

export const metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Contact Mayank Enterprise in GIDC Vapi, Gujarat for industrial hardware and machinery quotations via enquiry form, phone, email, or WhatsApp.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Let's Discuss Your Industrial Supply Needs"
        description="Reach our procurement team directly for stock checks, bulk pricing, contract supply discussions, or GST quotations."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="blueprint-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Contact Details Column */}
            <div className="space-y-6 lg:col-span-5">
              <div className="border border-[#11112D]/15 bg-[#11112D] p-7 text-white">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#C59CE0]">
                  01 / Direct Contact Persons
                </p>
                <div className="mt-5 divide-y divide-white/12">
                  {siteConfig.contacts.map((person) => (
                    <div
                      key={person.phoneDisplay}
                      className="py-4 first:pt-0 last:pb-0"
                    >
                      <p className="font-heading text-lg font-bold text-white">
                        {person.name}
                      </p>
                      <p className="text-xs text-slate-300">{person.role}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        <a
                          href={person.phoneHref}
                          className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-[#E5D3F2] hover:text-white"
                        >
                          <Phone className="h-4 w-4" aria-hidden="true" />
                          <span>{person.phoneDisplay}</span>
                        </a>
                        <WhatsAppButton
                          phoneDigits={person.whatsappDigits}
                          label="WhatsApp"
                          size="sm"
                          className="rounded-[2px]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-[#11112D]/15 bg-white p-7">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#6B287F]">
                  02 / Office &amp; GST Details
                </h2>

                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#6B287F]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-[#11112D]">
                        Business Address
                      </dt>
                      <dd className="mt-0.5 leading-relaxed text-[#4A4A68]">
                        {siteConfig.address.full}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#6B287F]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-[#11112D]">Email</dt>
                      <dd className="mt-0.5">
                        <a
                          href={`mailto:${siteConfig.email}`}
                          className="break-all font-medium text-[#42115D] underline-offset-2 hover:underline"
                        >
                          {siteConfig.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ShieldCheck
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#6B287F]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-[#11112D]">
                        GST Registration
                      </dt>
                      <dd className="mt-0.5 font-mono text-sm font-semibold text-[#11112D]">
                        {siteConfig.gstNumber}
                      </dd>
                      <dd className="mt-1 text-xs text-[#4A4A68]">
                        {siteConfig.gstVerifiedNote}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="border border-dashed border-[#6B287F]/40 bg-white p-6">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B287F]">
                  03 / Location Map Pin
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#11112D]">
                  DN Complex, Shop No. 1, J Type, GIDC Vapi – 398191
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#4A4A68]">
                  Interactive Google Maps embed will be activated once the exact
                  map coordinates are confirmed by the business owner.
                </p>
              </div>
            </div>

            {/* Enquiry Form Column */}
            <div
              id="enquiry-form"
              className="scroll-mt-28 border border-[#11112D]/15 bg-white p-6 sm:p-8 lg:col-span-7"
            >
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
