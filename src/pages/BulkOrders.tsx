import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Check, Package, Users, DollarSign, Phone } from "lucide-react";

const benefits = [
  { icon: Package, title: "Minimum Order: 50 Units", desc: "Flexible quantities for all business sizes." },
  { icon: DollarSign, title: "Wholesale Pricing", desc: "Volume discounts up to 40% off retail." },
  { icon: Users, title: "Dedicated Account Manager", desc: "Personal support for your business needs." },
  { icon: Phone, title: "Priority Support", desc: "Direct line to our B2B team." },
];

export default function BulkOrders() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="container mx-auto px-4 py-20 text-center max-w-lg">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <Check className="h-10 w-10 text-primary" />
        </div>
        <h1 className="font-display text-3xl font-bold mb-4">Inquiry Submitted!</h1>
        <p className="text-muted-foreground">Our B2B team will get back to you within 24 hours.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="font-display text-4xl font-bold mb-4">Retailer & Bulk Orders</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Partner with Gomex and bring smart lunch solutions to your customers. Wholesale pricing available for retailers, distributors, and corporate clients.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {benefits.map((b) => (
          <div key={b.title} className="bg-card rounded-2xl p-6 border border-border text-center">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <b.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-display font-semibold mb-2 text-sm">{b.title}</h3>
            <p className="text-muted-foreground text-sm">{b.desc}</p>
          </div>
        ))}
      </div>

      {/* Pricing tiers */}
      <div className="bg-card rounded-2xl border border-border p-8 mb-16">
        <h2 className="font-display text-2xl font-bold mb-6 text-center">Wholesale Pricing Tiers</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-3 pr-4 font-display font-semibold">Quantity</th>
                <th className="py-3 px-4 font-display font-semibold">Discount</th>
                <th className="py-3 px-4 font-display font-semibold">Gomex Mini</th>
                <th className="py-3 px-4 font-display font-semibold">Gomex Standard</th>
                <th className="py-3 pl-4 font-display font-semibold">Gomex Pro</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border"><td className="py-3 pr-4 font-medium text-foreground">50–99</td><td className="py-3 px-4">15% off</td><td className="py-3 px-4">$50.99</td><td className="py-3 px-4">$76.49</td><td className="py-3 pl-4">$118.99</td></tr>
              <tr className="border-b border-border"><td className="py-3 pr-4 font-medium text-foreground">100–499</td><td className="py-3 px-4">25% off</td><td className="py-3 px-4">$44.99</td><td className="py-3 px-4">$67.49</td><td className="py-3 pl-4">$104.99</td></tr>
              <tr><td className="py-3 pr-4 font-medium text-foreground">500+</td><td className="py-3 px-4">40% off</td><td className="py-3 px-4">$35.99</td><td className="py-3 px-4">$53.99</td><td className="py-3 pl-4">$83.99</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground mt-4 text-center">Custom pricing available for orders above 1,000 units. Contact us for a quote.</p>
      </div>

      {/* Inquiry form */}
      <div className="max-w-2xl mx-auto">
        <h2 className="font-display text-2xl font-bold mb-6 text-center">Request a Quote</h2>
        <form
          onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
          className="bg-card rounded-2xl border border-border p-8 space-y-4"
        >
          <div className="grid grid-cols-2 gap-4">
            <div><Label htmlFor="bname">Business Name</Label><Input id="bname" placeholder="Company Inc." className="mt-1" required /></div>
            <div><Label htmlFor="cname">Contact Name</Label><Input id="cname" placeholder="Jane Smith" className="mt-1" required /></div>
          </div>
          <div><Label htmlFor="bemail">Business Email</Label><Input id="bemail" type="email" placeholder="jane@company.com" className="mt-1" required /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><Label htmlFor="bphone">Phone</Label><Input id="bphone" placeholder="+1 (555) 000-0000" className="mt-1" /></div>
            <div><Label htmlFor="bqty">Estimated Quantity</Label><Input id="bqty" type="number" placeholder="100" className="mt-1" required /></div>
          </div>
          <div><Label htmlFor="bmsg">Additional Details</Label><Textarea id="bmsg" placeholder="Tell us about your needs..." className="mt-1" rows={4} /></div>
          <Button variant="hero" size="lg" type="submit" className="w-full">Submit Inquiry</Button>
        </form>
      </div>
    </div>
  );
}
