import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone, Check } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="container mx-auto px-4 py-20 text-center max-w-lg">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <Check className="h-10 w-10 text-primary" />
        </div>
        <h1 className="font-display text-3xl font-bold mb-4">Message Sent!</h1>
        <p className="text-muted-foreground">We'll get back to you within 24 hours.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="font-display text-4xl font-bold mb-4">Get in Touch</h1>
        <p className="text-muted-foreground text-lg">Have a question? We'd love to hear from you.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-16">
        {[
          { icon: Mail, title: "Email", value: "info@gmiculinae.co.za" },
          { icon: Phone, title: "Phone", value: "+1 (555) 123-4567" },
          { icon: MapPin, title: "Office", value: "San Francisco, CA" },
        ].map((c) => (
          <div key={c.title} className="bg-card rounded-2xl border border-border p-6 text-center">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <c.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-display font-semibold mb-1">{c.title}</h3>
            <p className="text-sm text-muted-foreground">{c.value}</p>
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
        className="max-w-2xl mx-auto bg-card rounded-2xl border border-border p-8 space-y-4"
      >
        <div className="grid grid-cols-2 gap-4">
          <div><Label htmlFor="cname">Name</Label><Input id="cname" placeholder="Your name" className="mt-1" required /></div>
          <div><Label htmlFor="cemail">Email</Label><Input id="cemail" type="email" placeholder="you@email.com" className="mt-1" required /></div>
        </div>
        <div><Label htmlFor="csubject">Subject</Label><Input id="csubject" placeholder="How can we help?" className="mt-1" required /></div>
        <div><Label htmlFor="cmessage">Message</Label><Textarea id="cmessage" placeholder="Your message..." className="mt-1" rows={5} required /></div>
        <Button variant="hero" size="lg" type="submit" className="w-full">Send Message</Button>
      </form>
    </div>
  );
}
