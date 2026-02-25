import { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="container mx-auto px-4 py-20 text-center max-w-lg">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <Check className="h-10 w-10 text-primary" />
        </div>
        <h1 className="font-display text-3xl font-bold mb-4">Order Confirmed!</h1>
        <p className="text-muted-foreground mb-2">Thank you for your purchase. Your order has been placed successfully.</p>
        <p className="text-sm text-muted-foreground mb-8">You will receive a confirmation email shortly.</p>
        <Link to="/">
          <Button variant="hero" size="lg">Back to Home</Button>
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold mb-4">Nothing to checkout</h1>
        <Link to="/products"><Button variant="hero" size="lg">Go Shopping</Button></Link>
      </div>
    );
  }

  const shipping = totalPrice >= 100 ? 0 : 9.99;

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="font-display text-3xl font-bold mb-8">Checkout</h1>
      <div className="grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-card rounded-2xl border border-border p-6 space-y-4">
            <h2 className="font-display font-semibold text-lg">Shipping Information</h2>
            <div className="grid grid-cols-2 gap-4">
              <div><Label htmlFor="fname">First Name</Label><Input id="fname" placeholder="John" className="mt-1" /></div>
              <div><Label htmlFor="lname">Last Name</Label><Input id="lname" placeholder="Doe" className="mt-1" /></div>
            </div>
            <div><Label htmlFor="email">Email</Label><Input id="email" type="email" placeholder="john@example.com" className="mt-1" /></div>
            <div><Label htmlFor="address">Address</Label><Input id="address" placeholder="123 Main St" className="mt-1" /></div>
            <div className="grid grid-cols-3 gap-4">
              <div><Label htmlFor="city">City</Label><Input id="city" placeholder="City" className="mt-1" /></div>
              <div><Label htmlFor="state">State</Label><Input id="state" placeholder="State" className="mt-1" /></div>
              <div><Label htmlFor="zip">Zip</Label><Input id="zip" placeholder="12345" className="mt-1" /></div>
            </div>
          </div>
          <div className="bg-card rounded-2xl border border-border p-6 space-y-4">
            <h2 className="font-display font-semibold text-lg">Payment</h2>
            <div><Label htmlFor="card">Card Number</Label><Input id="card" placeholder="4242 4242 4242 4242" className="mt-1" /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><Label htmlFor="exp">Expiry</Label><Input id="exp" placeholder="MM/YY" className="mt-1" /></div>
              <div><Label htmlFor="cvc">CVC</Label><Input id="cvc" placeholder="123" className="mt-1" /></div>
            </div>
          </div>
          <Button
            variant="hero"
            size="xl"
            className="w-full"
            onClick={() => { clearCart(); setSubmitted(true); }}
          >
            Place Order — R{(totalPrice + shipping).toFixed(2)}
          </Button>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-card rounded-2xl border border-border p-6 space-y-4 sticky top-24">
            <h2 className="font-display font-semibold text-lg">Order Summary</h2>
            {items.map((item) => (
              <div key={`${item.productId}-${item.size}-${item.color}`} className="flex gap-3 items-center">
                <img src={item.image} alt={item.name} className="w-14 h-14 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.size} · {item.color} · ×{item.quantity}</p>
                </div>
                <span className="text-sm font-medium">R{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="border-t border-border pt-3 space-y-1 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>R{totalPrice.toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{shipping === 0 ? "Free" : `R${shipping}`}</span></div>
              <div className="flex justify-between font-semibold pt-2 border-t border-border">
                <span>Total</span>
                <span className="font-display text-primary">R{(totalPrice + shipping).toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
