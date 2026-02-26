"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

const faqs = [
  {
    question: "How do I get started with the platform?",
    answer:
      "Getting started is simple. Sign up for a free account, choose your preferred components, and follow our quick-start guide. You'll have your first project running in minutes with no configuration needed.",
  },
  {
    question: "Can I customize the components to match my brand?",
    answer:
      "Absolutely. Every component is built with full customization in mind. Adjust colors, typography, spacing, and behavior through our theming system, or edit the source code directly — you own it completely.",
  },
  {
    question: "Is there a free tier available?",
    answer:
      "Yes, we offer a generous free tier that includes access to all core components with no time limit. Advanced theming, priority support, and team collaboration features are available on paid plans.",
  },
  {
    question: "How does the AI integration work?",
    answer:
      "Our platform supports multiple AI models including Gemini, GPT-4, and others. Connect your existing API keys and our components handle the integration layer, streaming responses, and error handling automatically.",
  },
  {
    question: "What frameworks and libraries are supported?",
    answer:
      "We support Next.js, React, and Remix out of the box. Components are built on Radix UI primitives and styled with Tailwind CSS, making them easy to drop into any modern frontend stack.",
  },
  {
    question: "Is enterprise support available?",
    answer:
      "Yes. We offer dedicated enterprise plans with SLA-backed support, custom onboarding, a private Slack channel, and direct access to our engineering team. Contact us to discuss your specific requirements.",
  },
];

export default function FaqSection() {
  return (
    <section className='py-16 md:py-32'>
      <div className='mx-auto max-w-3xl px-6'>
        {/* Heading block */}
        <div className='mb-10 flex flex-col gap-4'>
          <h2 className='text-balance text-4xl font-semibold lg:text-5xl'>
            Frequently asked questions
          </h2>

          <div className='flex flex-wrap items-center gap-x-4 gap-y-2'>
            <p className='text-muted-foreground leading-relaxed'>
              Can&apos;t find the answer you&apos;re looking for? Reach out to
              our support team — we&apos;re happy to help.
            </p>

            <Link
              href='#'
              className='text-primary hover:text-primary/70 group inline-flex items-center gap-2 text-sm font-medium whitespace-nowrap transition-colors duration-200'
            >
              <MessageCircle className='size-4' />
              Contact support
              <ArrowRight className='size-4 transition-transform duration-200 group-hover:translate-x-1' />
            </Link>
          </div>
        </div>

        {/* Accordion */}
        <Accordion
          type='single'
          collapsible
          className='w-full rounded-lg border'
        >
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className='border-b px-4 last:border-b-0'
            >
              <AccordionTrigger className='py-4 text-left text-sm font-medium hover:no-underline md:text-base data-[state=open]:text-primary'>
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className='text-muted-foreground text-sm leading-relaxed'>
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
