import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'What is the minimum order quantity?',
    answer: 'Minimum order quantities vary by product type. Most of our packaging products start at 50-100 units. Custom printed items typically require a minimum of 100-250 units. Contact us for specific product MOQs.',
  },
  {
    question: 'Do you offer design assistance?',
    answer: 'Yes! We offer free design assistance for all orders. Our experienced design team can help you create custom artwork, optimize your designs for print, and ensure your packaging looks exactly how you envision it.',
  },
  {
    question: 'Can I request samples before ordering?',
    answer: "Absolutely! We offer sample kits so you can feel the quality of our materials before committing to a full order. Sample costs are refunded when you place an order within 30 days.",
  },
  {
    question: 'What customization options are available?',
    answer: 'We offer full-color CMYK printing, spot colors, foil stamping, embossing/debossing, matte/gloss finishes, custom die-cuts, and various coating options. Our team can help you choose the best options for your brand.',
  },
  {
    question: 'How long does production take?',
    answer: 'Standard production time is 5-7 business days after artwork approval. Rush production (2-3 business days) is available for an additional fee. Complex custom orders may require 10-14 business days.',
  },
  {
    question: 'What materials do you offer?',
    answer: 'We offer a wide range of materials including kraft paper, corrugated cardboard, rigid board, SBS paperboard, mylar, and eco-friendly options. All materials are FSC certified and many are made from recycled content.',
  },
  {
    question: 'Do you offer eco-friendly packaging options?',
    answer: "Yes! We're committed to sustainability. We offer recycled materials, biodegradable options, soy-based inks, and FSC-certified papers. Our eco-friendly packaging performs just as well as traditional options.",
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, Apple Pay, Google Pay, and wire transfers for large orders. Net-30 terms available for qualified businesses.',
  },
  {
    question: 'Do you ship internationally?',
    answer: "Yes, we ship worldwide! International shipping rates are calculated at checkout based on your location and order size. We partner with reliable carriers to ensure safe delivery.",
  },
  {
    question: 'What if I need to make changes to my order?',
    answer: 'You can modify your order before artwork approval at no extra cost. Changes after approval may incur additional fees depending on the stage of production. Contact our team immediately if you need to make changes.',
  },
];

const FAQ = () => {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container-wide">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-h2 text-foreground mb-4">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Find answers to common questions about our products, ordering process, and services.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-primary/30"
              >
                <AccordionTrigger className="text-left font-heading font-semibold text-foreground hover:text-primary hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
