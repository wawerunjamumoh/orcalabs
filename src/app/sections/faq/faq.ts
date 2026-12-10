import { Component } from '@angular/core';

type FaqItem = {
  question: string;
  answer: string;
};

@Component({
  selector: 'app-faq',
  templateUrl: './faq.html',
})
export class Faq {
  // Answers are mirrored in the FAQPage structured data in src/index.html —
  // keep the two in sync.
  protected readonly faqs: FaqItem[] = [
    {
      question: 'What types of businesses does OrcaLabs work with?',
      answer:
        'Mostly small and medium-sized businesses, educational institutions and service-based organisations — schools, clinics, agencies, distributors, property and professional firms. The common thread is not the industry but the problem: manual admin, disconnected tools, or a website that no longer earns its keep. If your organisation does not fit those examples, ask anyway.',
    },
    {
      question: 'How much does a project cost?',
      answer:
        'The starting prices on this page are real floors, not teasers. Most work is fixed-price: after a short call you get a written scope with the final figure, deposit and milestone dates. If the requirements change the size of the work mid-build, you get a written variation with its own price before it is built — never an hourly surprise.',
    },
    {
      question: 'How long does development take?',
      answer:
        'A landing page takes 1–2 weeks, a business website 2–4 weeks, and a business system or automation project 6–12 weeks depending on scope. The dates are in the written scope before work starts, and you see working software weekly along the way.',
    },
    {
      question: 'Can OrcaLabs improve software that already exists?',
      answer:
        'Usually, yes. We look at what you have and say plainly whether it is worth improving or replacing. If the existing stack is workable we improve it; if not, we quote a rebuild rather than bill you for patching something that will not hold.',
    },
    {
      question: 'Does OrcaLabs provide post-launch support?',
      answer:
        'Yes. The first 30 days of fixes are included after launch. After that, optional monthly maintenance covers updates, backups, security and small changes, starting at KES 5,000 a month. You are not obliged to take it.',
    },
    {
      question: 'Who owns the delivered software?',
      answer:
        'You do. Code, hosting, domain, database and third-party accounts are handed over in your name at launch, with setup documentation. There is no lock-in and no licence fee to keep using what you paid for.',
    },
    {
      question: 'Does OrcaLabs work remotely?',
      answer:
        'Yes. We are based in Nairobi and work remotely with clients across Kenya and East Africa using calls, shared documents and a live link for weekly demos. Where meeting in person genuinely helps, we arrange it.',
    },
    {
      question: 'What happens during the initial consultation?',
      answer:
        'A short, free conversation — usually 30 minutes — about the problem, who it affects and what you have already tried. You leave knowing whether the work is worth doing and roughly what it would take. If it is a fit, you get a written scope within a few days. If not, we say so.',
    },
  ];
}
