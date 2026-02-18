import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Thermometer, Battery, Zap, Shield, Snowflake, Cpu, BriefcaseBusiness, GraduationCap, HardHat, Plane } from "lucide-react";
import heroProduct from "@/assets/hero-product.jpg";
import lifestyleOffice from "@/assets/lifestyle-office.jpg";
import lifestyleOutdoor from "@/assets/lifestyle-outdoor.jpg";
import productFront from "@/assets/product-front.jpg";
import { products } from "@/data/products";

const features = [
  { icon: Thermometer, title: "Smart Temperature Control", desc: "Heat up to 80°C or cool down to 4°C with precision digital controls." },
  { icon: Battery, title: "12-Hour Battery Life", desc: "Rechargeable lithium battery lasts your entire day on a single charge." },
  { icon: Zap, title: "USB-C Fast Charging", desc: "Full charge in just 2.5 hours with universal USB-C connectivity." },
  { icon: Shield, title: "Food-Grade Materials", desc: "304 stainless steel interior, BPA-free, leak-proof, and dishwasher-safe." },
  { icon: Snowflake, title: "Dual Mode Technology", desc: "Switch between heating and cooling modes with a single button press." },
  { icon: Cpu, title: "Smart Auto-Shutoff", desc: "Intelligent safety features with overheat protection and auto-shutoff." },
];

const steps = [
  { num: "01", title: "Pack Your Meal", desc: "Place your food in the stainless steel container and seal the leak-proof lid." },
  { num: "02", title: "Set Temperature", desc: "Use the digital display to choose your ideal temperature — hot or cold." },
  { num: "03", title: "Enjoy Anywhere", desc: "Your meal stays at the perfect temperature for up to 12 hours, wherever you are." },
];

const audiences = [
  { icon: HardHat, title: "Construction & Field Workers", desc: "Hot meals on site, no microwave needed." },
  { icon: BriefcaseBusiness, title: "Office Professionals", desc: "Skip the cafeteria, enjoy home-cooked meals." },
  { icon: GraduationCap, title: "Students", desc: "Warm lunches at school, cool snacks after class." },
  { icon: Plane, title: "Travelers & Tourists", desc: "Eat well on the road, in any climate." },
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

      {/* Features */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl lg:text-4xl font-bold mb-4">Engineered for Everyday Life</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Cutting-edge thermal technology meets thoughtful design. Every feature built with purpose.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="group bg-card rounded-2xl p-8 border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                  <f.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-card">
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

      {/* Who it's for */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl lg:text-4xl font-bold mb-4">Designed for Everyone</h2>
            <p className="text-muted-foreground text-lg">From job sites to classrooms, Gomex fits your life.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {audiences.map((a) => (
              <div key={a.title} className="bg-card rounded-2xl p-6 border border-border text-center hover:shadow-md transition-shadow">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <a.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-display font-semibold mb-2">{a.title}</h3>
                <p className="text-muted-foreground text-sm">{a.desc}</p>
              </div>
            ))}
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
                    <span className="font-display font-bold text-xl text-primary">${p.price}</span>
                    {p.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">${p.originalPrice}</span>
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
    </div>
  );
}
