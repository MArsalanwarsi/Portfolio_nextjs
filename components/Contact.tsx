import CopyContact from "./CopyContact";
import ResumeButton from "./ResumeButton";
import { ArrowUpRight, FileText, Globe2, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Reveal } from "@/components/PremiumMotion";
import SectionHeader from "@/components/SectionHeader";
import { contactContent, siteConfig } from "@/data/portfolio";

const hasRealEmail = !siteConfig.email.includes("example.com");
const hasResume = siteConfig.resumeUrl !== "#";

const contactLinks = [
  {
    label: "GitHub",
    href: siteConfig.github,
    icon: GithubIcon,
    description: "Code and projects.",
    disabled: false,
  },
  {
    label: "LinkedIn",
    href: siteConfig.linkedin,
    icon: LinkedinIcon,
    description: "Experience and updates.",
    disabled: false,
  },
  {
    label: "Website",
    href: siteConfig.website,
    icon: Globe2,
    description: "Live portfolio.",
    disabled: false,
  },
  {
    label: "Email",
    href: hasRealEmail ? `mailto:${siteConfig.email}` : "",
    icon: Mail,
    description: "Direct contact.",
    disabled: !hasRealEmail,
  },
  {
    label: "Phone",
    href: `tel:${siteConfig.phone}`,
    icon: Phone,
    description: "Direct call.",
    disabled: !siteConfig.phone,
  },
  {
    label: "WhatsApp",
    href: siteConfig.whatsappUrl || "https://wa.me/923150207265",
    icon: MessageSquare,
    description: "Instant chat.",
    disabled: false,
  },
  {
    label: "Resume",
    href: hasResume ? siteConfig.resumeUrl : "",
    icon: FileText,
    description: "One-page summary.",
    disabled: !hasResume,
  },
].filter((link) => !link.disabled);

export default function Contact() {
  const contactHref = hasRealEmail
    ? `mailto:${siteConfig.email}`
    : siteConfig.linkedin;

  return (
    <section id="contact" className="px-4 py-20 sm:px-6 lg:py-28 bg-paddock-olive text-chalk-cream">
      <div className="mx-auto w-full max-w-6xl border-t border-tarmac-gray/30 pt-16">
        <SectionHeader
          {...contactContent.header}
        />

        <Reveal amount={0.08} className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="order-2 lg:order-1 rounded-[8px] border border-tarmac-gray/40 bg-visor-black/90 p-6 sm:p-8 flex flex-col justify-between gap-10">
            <div>
              <span className="font-mono text-[9.26px] tracking-[0.2em] uppercase text-signal-lime">
                {contactContent.card.eyebrow}
              </span>
              <h3 className="mt-4 font-sans text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-chalk-cream">
                {siteConfig.availability}
              </h3>
              <p className="mt-4 max-w-md text-sm leading-6 text-stone-gray font-sans">
                {contactContent.card.description}
              </p>
              <div className="mt-5 inline-flex items-center gap-2 border border-tarmac-gray/40 bg-paddock-olive/50 px-3 py-1.5 text-xs font-mono uppercase tracking-wider text-sage-fog">
                <MapPin className="size-3.5 text-signal-lime" aria-hidden="true" />
                <span data-copyable>{siteConfig.location}</span>
              </div>
            </div>

            <div className="space-y-4">
              <a
                href={contactHref}
                target={hasRealEmail ? undefined : "_blank"}
                rel={hasRealEmail ? undefined : "noopener noreferrer"}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[8px] bg-signal-lime px-6 text-sm font-sans font-extrabold uppercase tracking-wider text-paddock-olive transition-transform hover:brightness-105 active:scale-[0.98]"
              >
                {hasRealEmail
                  ? contactContent.card.emailButton
                  : contactContent.card.linkedinButton}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>

              <div className="grid gap-2 pt-2">
                {contactLinks.map((link) => {
                  const Icon = link.icon;
                  const isMail = link.href.startsWith("mailto:");
                  const isPhone = link.href.startsWith("tel:");
                  const isResume = link.label.toLowerCase() === "resume";

                  return (
                    <div key={link.label} className="flex min-w-0 flex-wrap items-center rounded-[8px] border border-tarmac-gray/30 bg-paddock-olive/40 transition-colors hover:border-signal-lime/60">
                      {isResume ? (
                        <ResumeButton
                          ariaLabel="Resume — open protected download terminal"
                          className="flex min-h-11 flex-1 items-center justify-between gap-3 px-3.5 text-left text-xs font-sans uppercase tracking-wider text-sage-fog transition hover:text-chalk-cream"
                        >
                          <span className="flex items-center gap-2.5">
                            <Icon className="size-3.5 text-signal-lime" aria-hidden="true" />
                            {link.label}
                          </span>
                          <ArrowUpRight className="size-3.5 text-lichen-gray" aria-hidden="true" />
                        </ResumeButton>
                      ) : (
                        <a
                          href={link.href}
                          target={isMail || isPhone ? undefined : "_blank"}
                          rel={isMail || isPhone ? undefined : "noopener noreferrer"}
                          className="flex min-h-11 flex-1 items-center justify-between gap-3 px-3.5 text-xs font-sans uppercase tracking-wider text-sage-fog transition hover:text-chalk-cream"
                        >
                          <span className="flex items-center gap-2.5">
                            <Icon className="size-3.5 text-signal-lime" aria-hidden="true" />
                            {link.label}
                          </span>
                          {!isMail && !isPhone && <ArrowUpRight className="size-3.5 text-lichen-gray" aria-hidden="true" />}
                        </a>
                      )}
                      {(isMail || isPhone) && <CopyContact value={isMail ? siteConfig.email : siteConfig.phone} label={isMail ? "email address" : "phone number"} />}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
