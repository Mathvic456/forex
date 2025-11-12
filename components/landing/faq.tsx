"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqItems = [
  {
    question: "Is ForexElite secure and regulated?",
    answer:
      "Yes, ForexElite is ISO 27001 certified and FCA registered. We employ 256-bit SSL encryption and maintain strict compliance with international financial regulations. Your funds and data are protected by enterprise-grade security protocols.",
  },
  {
    question: "What are the minimum investment requirements?",
    answer:
      "Our minimum deposit is $500, making professional forex investment accessible to everyone. There are no hidden fees, and you can withdraw your funds anytime with full transparency.",
  },
  {
    question: "How are returns calculated?",
    answer:
      "Returns are calculated based on your invested capital, market conditions, and current forex pair performance. Our transparent dashboard shows real-time calculations with detailed breakdowns for 3, 6, and 12-month projections.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept Bitcoin, Ethereum, and USDT for deposits. Cryptocurrency payments are instant and secure. We also support traditional bank transfers for large investments.",
  },
  {
    question: "How often can I withdraw my funds?",
    answer:
      "You can withdraw your funds anytime. Withdrawals are processed within 24 hours for crypto payments and 3-5 business days for bank transfers. There are no withdrawal limits or penalties.",
  },
  {
    question: "What happens if I need support?",
    answer:
      "Our 24/7 customer support team is available via email, live chat, and phone. We respond to all inquiries within 2 hours. Premium members get dedicated account managers.",
  },
]

export function FAQ() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-4">Frequently Asked Questions</h2>
        <p className="text-center text-muted-foreground mb-12">
          Find answers to common questions about ForexElite and our investment platform
        </p>
        <Accordion type="single" collapsible className="w-full">
          {faqItems.map((item, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left hover:text-secondary">{item.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
