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
      question: 'How much will my project cost?',
      answer:
        'The starting prices on this page are real floors, not teasers. Most work is fixed-price: after a short call you get a written scope with the final figure, deposit and milestone dates. No hourly surprises.',
    },
    {
      question: 'How long does a project take?',
      answer:
        'A landing page takes 1–2 weeks, a business website 2–4 weeks, and a web application 6–12 weeks depending on scope. The dates are in the written scope before work starts.',
    },
    {
      question: 'What happens if requirements change mid-build?',
      answer:
        'The scope lists what is in and what is deliberately out. Small adjustments during the build are absorbed; anything that changes the size of the work gets a written variation with its own price before it is built.',
    },
    {
      question: 'Do I own the code, accounts and data?',
      answer:
        'Yes. Code, hosting, domain, database and third-party accounts are handed over in your name at launch, with setup documentation. There is no lock-in.',
    },
    {
      question: 'I already have a website. Can you work with it?',
      answer:
        'Usually, yes. If the existing stack is workable I improve it; if it is not, I will say so and quote a rebuild rather than bill you for patching something that will not hold.',
    },
    {
      question: 'What happens after launch?',
      answer:
        'The first 30 days of fixes are included. After that, optional monthly maintenance covers updates, backups, security and small changes, starting at KES 5,000 a month.',
    },
  ];
}
