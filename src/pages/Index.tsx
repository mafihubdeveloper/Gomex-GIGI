import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Thermometer, Battery, Zap, Shield, Snowflake, Cpu } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import heroProduct from "@/assets/hero-product.jpg";
import lifestyleOffice from "@/assets/lifestyle-office.jpg";
import lifestyleOutdoor from "@/assets/lifestyle-outdoor.jpg";
import productAngle from "@/assets/product-angle1.jpg";
import productTemp from "@/assets/product-detail-temp.jpg";
import productOpen from "@/assets/product-open-food.jpg";
import lifestyleCarry from "@/assets/lifestyle-carry.jpg";
import productCharging from "@/assets/product-charging.jpg";
import productCutaway from "@/assets/product-cutaway.png";
import { products } from "@/data/products";

const faqs = [
  { q: "How does Gomex heat and cool food?", a: "Gomex uses advanced thermoelectric (Peltier) technology to both heat and cool. Unlike traditional heating elements, this allows the same device to switch between warming and chilling your food with precision digital control." },
  { q: "How long does the battery last?", a: "The Gomex Standard lasts up to 12 hours, the Pro up to 14 hours, and the Mini up to 8 hours on a single charge. Battery life depends on the set temperature and ambient conditions." },
  { q: "Is it safe to use?", a: "Absolutely. Gomex features auto-shutoff, overheat protection, and is made with food-grade 304 stainless steel and BPA-free materials. All models are certified to international safety standards." },
  { q: "Can I put it in the dishwasher?", a: "The inner stainless steel container is dishwasher-safe. The outer unit with electronics should be wiped clean with a damp cloth. Never submerge the main unit in water." },
  { q: "What temperature range can Gomex achieve?", a: "Heating: 40°C to 80°C (85°C for Pro). Cooling: 4°C to 15°C (2°C for Pro). You can set your desired temperature precisely using the digital display." },
  { q: "How long does it take to heat food?", a: "From room temperature, Gomex can heat food to 70°C in approximately 20-30 minutes. Cooling to refrigerator temperature takes about 25-35 minutes." },
  { q: "Is there a warranty?", a: "Yes. Gomex Standard comes with a 2-year warranty, Gomex Pro with 3 years, and Gomex Mini with 1 year. This covers manufacturing defects and battery issues." },
  { q: "Do you ship internationally?", a: "Yes! We ship to over 30 countries. Shipping is free on orders over R100. International orders typically arrive within 7-14 business days." },
  { q: "Can I use Gomex while it's charging?", a: "Yes, Gomex supports pass-through charging, so you can plug it in via USB-C and use it simultaneously." },
  { q: "How do I place a bulk or wholesale order?", a: "Visit our Bulk Orders page to see wholesale pricing and submit an inquiry. Our B2B team will get back to you within 24 hours with a custom quote." },
];

const visualFeatures = [
  { icon: Thermometer, title: "Smart Temperature Control", desc: "Heat up to 80°C or cool down to 4°C.", image: productTemp },
  { icon: Battery, title: "12-Hour Battery Life", desc: "Lasts your entire day on a single charge.", image: productCharging },
  { icon: Zap, title: "USB-C Fast Charging", desc: "Full charge in just 2.5 hours.", image: productAngle },
  { icon: Shield, title: "Food-Grade Stainless Steel", desc: "BPA-free, leak-proof, dishwasher-safe.", image: productOpen },
];

const steps = [
  { num: "01", title: "Pack Your Meal", desc: "Place your food in the stainless steel container and seal the leak-proof lid." },
  { num: "02", title: "Set Temperature", desc: "Use the digital display to choose your ideal temperature — hot or cold." },
  { num: "03", title: "Enjoy Anywhere", desc: "Your meal stays at the perfect temperature for up to 12 hours, wherever you are." },
];

export default function Index() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-card">
        <div className="container mx-auto px-4 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="animate-fade-up">
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                  Smart Thermal Technology
                </span>
                <h1 className="font-display text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight text-foreground">
                  Your Meal,{" "}
                  <span className="text-primary">Perfect Temp.</span>
                  <br />
                  Always.
                </h1>
              </div>
              <p className="animate-fade-up-delay-1 text-lg text-muted-foreground max-w-lg leading-relaxed">
                Gomex is the smart lunch box that heats or cools your food on demand. 
                Rechargeable battery lasts up to 12 hours. Eat better, everywhere.
              </p>
              <div className="animate-fade-up-delay-2 flex flex-wrap gap-4">
                <Link to="/products">
                  <Button variant="hero" size="xl">Shop Now</Button>
                </Link>
                <Link to="/products/gomex-standard">
                  <Button variant="heroOutline" size="xl">View Product</Button>
                </Link>
              </div>
              <div className="animate-fade-up-delay-3">
                <Link to="/bulk-orders" className="text-sm text-muted-foreground hover:text-primary transition-colors underline underline-offset-4">
                  Retailer? Place a bulk order →
                </Link>
              </div>
            </div>
            <div className="animate-fade-up-delay-1 relative">
              <div className="animate-float">
                <img
                  src={heroProduct}
                  alt="Gomex Smart Thermal Lunch Box"
                  className="w-full rounded-3xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Gallery Showcase */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl lg:text-4xl font-bold mb-4">See Gomex in Action</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Designed to look as good as it performs. Every angle, every detail — crafted with purpose.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div>
              <img src={productAngle} alt="Gomex product angle view" className="w-full h-64 object-cover rounded-2xl shadow-lg" />
            </div>
            <div>
              <img src={productTemp} alt="Digital temperature display" className="w-full h-64 object-cover rounded-2xl shadow-lg" />
            </div>
            <div>
              <img src={productCutaway} alt="Gomex internal technology cutaway" className="w-full h-64 object-cover rounded-2xl shadow-lg" />
            </div>
            <div>
              <img src={productOpen} alt="Gomex with fresh food inside" className="w-full h-64 object-cover rounded-2xl shadow-lg" />
            </div>
            <div>
              <img src={productCharging} alt="USB-C charging" className="w-full h-64 object-cover rounded-2xl shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Visual Features */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl lg:text-4xl font-bold mb-4">Engineered for Everyday Life</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Cutting-edge thermal technology meets thoughtful design.
            </p>
          </div>
          <div className="space-y-16">
            {visualFeatures.map((f, i) => (
              <div
                key={f.title}
                className={`grid md:grid-cols-2 gap-8 items-center ${i % 2 === 1 ? "md:direction-rtl" : ""}`}
              >
                <div className={`${i % 2 === 1 ? "md:order-2" : ""}`}>
                  <img
                    src={f.image}
                    alt={f.title}
                    className="w-full h-72 md:h-96 object-cover rounded-2xl shadow-lg"
                  />
                </div>
                <div className={`space-y-4 ${i % 2 === 1 ? "md:order-1" : ""}`}>
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <f.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-display text-2xl lg:text-3xl font-bold">{f.title}</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed max-w-md">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl lg:text-4xl font-bold mb-4">How Gomex Works</h2>
            <p className="text-muted-foreground text-lg">Three simple steps to a perfect meal.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s) => (
              <div key={s.num} className="text-center space-y-4">
                <span className="font-display text-5xl font-bold text-primary/20">{s.num}</span>
                <h3 className="font-display text-xl font-semibold">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mx-auto">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 grid md:grid-cols-2 gap-6">
            <img src={lifestyleOffice} alt="Using Gomex at the office" className="rounded-2xl shadow-lg w-full h-64 object-cover" />
            <img src={lifestyleOutdoor} alt="Using Gomex outdoors" className="rounded-2xl shadow-lg w-full h-64 object-cover" />
          </div>
        </div>
      </section>

      {/* Product preview */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl lg:text-4xl font-bold mb-4">Choose Your Gomex</h2>
            <p className="text-muted-foreground text-lg">Three models, one smart solution.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {products.map((p) => (
              <Link
                key={p.id}
                to={`/products/${p.id}`}
                className="group bg-background rounded-2xl overflow-hidden border border-border hover:shadow-xl hover:border-primary/20 transition-all duration-300"
              >
                <div className="overflow-hidden">
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="font-display font-semibold text-lg">{p.name}</h3>
                  <p className="text-sm text-muted-foreground">{p.subtitle}</p>
                  <div className="flex items-center gap-2 pt-2">
                    <span className="font-display font-bold text-xl text-primary">R{p.price}</span>
                    {p.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">R{p.originalPrice}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    {"★".repeat(Math.round(p.rating))} <span className="ml-1">({p.reviewCount})</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl lg:text-5xl font-bold mb-6">Ready to Upgrade Your Lunch?</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
            Join thousands who've made the switch to smart, temperature-controlled meals.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/products">
              <Button variant="hero" size="xl">Shop Now</Button>
            </Link>
            <Link to="/bulk-orders">
              <Button variant="heroOutline" size="xl">Bulk Orders</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl lg:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground text-lg">Everything you need to know about Gomex.</p>
          </div>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="bg-background rounded-2xl border border-border px-6 data-[state=open]:border-primary/30"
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
      </section>
    </div>
  );
}
