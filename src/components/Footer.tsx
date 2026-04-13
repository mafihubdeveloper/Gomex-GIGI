import { Link } from "react-router-dom";
import logo from "@/assets/gmi-culinae-logo-Final.png";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <img src={logo} alt="GMI Culinae logo" className="h-12 w-auto mb-4" />
            <p className="text-sm text-muted-foreground leading-relaxed">
              Smart thermal lunch solutions for the modern lifestyle. Heat it. Cool it. Love it.
            </p>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-4 text-sm uppercase tracking-wider">Shop</h4>
            <div className="space-y-2">
              <Link to="/products" className="block text-sm text-muted-foreground hover:text-primary transition-colors">All Products</Link>
              <Link to="/products/gomex-standard" className="block text-sm text-muted-foreground hover:text-primary transition-colors">Gomex Standard</Link>
              <Link to="/products/gomex-pro" className="block text-sm text-muted-foreground hover:text-primary transition-colors">Gomex Pro</Link>
              <Link to="/products/gomex-mini" className="block text-sm text-muted-foreground hover:text-primary transition-colors">Gomex Mini</Link>
            </div>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-4 text-sm uppercase tracking-wider">Company</h4>
            <div className="space-y-2">
              <Link to="/about" className="block text-sm text-muted-foreground hover:text-primary transition-colors">About Us</Link>
              <Link to="/bulk-orders" className="block text-sm text-muted-foreground hover:text-primary transition-colors">Wholesale</Link>
              <Link to="/contact" className="block text-sm text-muted-foreground hover:text-primary transition-colors">Contact</Link>
              <Link to="/faq" className="block text-sm text-muted-foreground hover:text-primary transition-colors">FAQ</Link>
            </div>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-4 text-sm uppercase tracking-wider">Support</h4>
            <div className="space-y-2">
              <Link to="/faq" className="block text-sm text-muted-foreground hover:text-primary transition-colors">Help Center</Link>
              <Link to="/contact" className="block text-sm text-muted-foreground hover:text-primary transition-colors">Get in Touch</Link>
              <p className="text-sm text-muted-foreground">GmiCulinae99@outlook.com</p>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          © 2026 Gomex. All rights reserved. Smart food, smarter living.
        </div>
      </div>
    </footer>
  );
}
