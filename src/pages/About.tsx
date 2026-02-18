import heroProduct from "@/assets/hero-product.jpg";
import lifestyleOffice from "@/assets/lifestyle-office.jpg";

export default function About() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="font-display text-4xl lg:text-5xl font-bold mb-6">About Gomex</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          We believe everyone deserves a perfect meal — hot or cold, wherever life takes them.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
        <img src={heroProduct} alt="Gomex product" className="rounded-2xl shadow-lg" />
        <div className="space-y-4">
          <h2 className="font-display text-2xl font-bold">Our Mission</h2>
          <p className="text-muted-foreground leading-relaxed">
            Gomex was born from a simple question: why should your meal be cold by lunchtime? We combined advanced thermoelectric technology with thoughtful, minimal design to create the world's smartest lunch box.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Our team of engineers and designers obsess over every detail — from the precision temperature control to the food-grade materials — to deliver a product that's as beautiful as it is functional.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-4 md:order-1">
          <h2 className="font-display text-2xl font-bold">Built for Everyone</h2>
          <p className="text-muted-foreground leading-relaxed">
            Whether you're a construction worker on a hot site, a student rushing between classes, or a professional at your desk — Gomex adapts to your life. We design for real people with real schedules.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            With sustainability at our core, Gomex reduces food waste and eliminates the need for single-use containers and microwaves. Smart food, smarter living.
          </p>
        </div>
        <img src={lifestyleOffice} alt="Gomex in use" className="rounded-2xl shadow-lg md:order-2" />
      </div>

      <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {[
          { num: "50K+", label: "Units Sold" },
          { num: "4.7★", label: "Avg Rating" },
          { num: "30+", label: "Countries" },
          { num: "2yr", label: "Warranty" },
        ].map((s) => (
          <div key={s.label} className="bg-card rounded-2xl p-6 border border-border">
            <p className="font-display text-3xl font-bold text-primary">{s.num}</p>
            <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
