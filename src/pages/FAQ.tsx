import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "How does Gomex heat and cool food?", a: "Gomex uses advanced thermoelectric (Peltier) technology to both heat and cool. Unlike traditional heating elements, this allows the same device to switch between warming and chilling your food with precision digital control." },
  { q: "How long does the battery last?", a: "The Gomex Standard lasts up to 12 hours, the Pro up to 14 hours, and the Mini up to 8 hours on a single charge. Battery life depends on the set temperature and ambient conditions." },
  { q: "Is it safe to use?", a: "Absolutely. Gomex features auto-shutoff, overheat protection, and is made with food-grade 304 stainless steel and BPA-free materials. All models are certified to international safety standards." },
  { q: "Can I put it in the dishwasher?", a: "The inner stainless steel container is dishwasher-safe. The outer unit with electronics should be wiped clean with a damp cloth. Never submerge the main unit in water." },
  { q: "What temperature range can Gomex achieve?", a: "Heating: 40°C to 80°C (85°C for Pro). Cooling: 4°C to 15°C (2°C for Pro). You can set your desired temperature precisely using the digital display." },
  { q: "How long does it take to heat food?", a: "From room temperature, Gomex can heat food to 70°C in approximately 20-30 minutes. Cooling to refrigerator temperature takes about 25-35 minutes." },
  { q: "Is there a warranty?", a: "Yes. Gomex Standard comes with a 2-year warranty, Gomex Pro with 3 years, and Gomex Mini with 1 year. This covers manufacturing defects and battery issues." },
  { q: "Do you ship internationally?", a: "Yes! We ship to over 30 countries. Shipping is free on orders over $100. International orders typically arrive within 7-14 business days." },
  { q: "Can I use Gomex while it's charging?", a: "Yes, Gomex supports pass-through charging, so you can plug it in via USB-C and use it simultaneously." },
  { q: "How do I place a bulk or wholesale order?", a: "Visit our Bulk Orders page to see wholesale pricing and submit an inquiry. Our B2B team will get back to you within 24 hours with a custom quote." },
];

export default function FAQ() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <div className="text-center mb-12">
        <h1 className="font-display text-4xl font-bold mb-4">Frequently Asked Questions</h1>
        <p className="text-muted-foreground text-lg">Everything you need to know about Gomex.</p>
      </div>
      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((faq, i) => (
          <AccordionItem
            key={i}
            value={`faq-${i}`}
            className="bg-card rounded-2xl border border-border px-6 data-[state=open]:border-primary/30"
          >
            <AccordionTrigger className="text-left font-display font-semibold hover:no-underline py-5">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
