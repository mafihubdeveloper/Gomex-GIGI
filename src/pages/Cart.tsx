import { Link } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Trash2, Minus, Plus, ShoppingCart } from "lucide-react";

export default function Cart() {
  const { items, removeItem, updateQuantity, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <ShoppingCart className="h-16 w-16 text-muted-foreground mx-auto mb-6" />
        <h1 className="font-display text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-muted-foreground mb-8">Add some products to get started.</p>
        <Link to="/products">
          <Button variant="hero" size="lg">Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="font-display text-3xl font-bold mb-8">Shopping Cart</h1>
      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={`${item.productId}-${item.size}-${item.color}`}
              className="bg-card rounded-2xl border border-border p-4 flex gap-4 items-center"
            >
              <img src={item.image} alt={item.name} className="w-24 h-24 rounded-xl object-cover" />
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-semibold">{item.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.size} · {item.color}
                </p>
                <p className="font-display font-bold text-primary mt-1">R{item.price}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity - 1)}
                  className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-accent transition-colors"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity + 1)}
                  className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-accent transition-colors"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <button
                onClick={() => removeItem(item.productId, item.size, item.color)}
                className="p-2 hover:bg-destructive/10 rounded-lg transition-colors text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="bg-card rounded-2xl border border-border p-6 h-fit sticky top-24 space-y-4">
          <h2 className="font-display font-semibold text-lg">Order Summary</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium">R{totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping</span>
              <span className="font-medium">{totalPrice >= 100 ? "Free" : "R9.99"}</span>
            </div>
            <div className="border-t border-border pt-2 flex justify-between">
              <span className="font-semibold">Total</span>
              <span className="font-display font-bold text-xl text-primary">
                R{(totalPrice + (totalPrice >= 100 ? 0 : 9.99)).toFixed(2)}
              </span>
            </div>
          </div>
          <Link to="/checkout">
            <Button variant="hero" size="lg" className="w-full mt-4">
              Proceed to Checkout
            </Button>
          </Link>
          <Link to="/products" className="block text-center text-sm text-muted-foreground hover:text-primary transition-colors">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
