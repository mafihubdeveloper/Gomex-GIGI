import { useParams, Link } from "react-router-dom";
import { products, reviews } from "@/data/products";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { ShoppingCart, Check, Star, ThumbsUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addItem } = useCart();
  const { toast } = useToast();
  const [selectedSize, setSelectedSize] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold mb-4">Product Not Found</h1>
        <Link to="/products" className="text-primary hover:underline">Back to Shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      image: product.images[0],
      size: product.sizes[selectedSize].label,
      color: product.colors[selectedColor].name,
      price: product.sizes[selectedSize].price,
      quantity,
    });
    toast({
      title: "Added to cart!",
      description: `${product.name} (${product.sizes[selectedSize].label}) × ${quantity}`,
    });
  };

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <div className="text-sm text-muted-foreground mb-8 flex gap-2">
        <Link to="/" className="hover:text-primary">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-primary">Shop</Link>
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Images */}
        <div className="space-y-4">
          <div className="bg-card rounded-2xl overflow-hidden border border-border">
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              className="w-full h-[500px] object-cover"
            />
          </div>
          <div className="flex gap-3">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(i)}
                className={`rounded-xl overflow-hidden border-2 transition-colors ${
                  i === selectedImage ? "border-primary" : "border-border"
                }`}
              >
                <img src={img} alt="" className="w-20 h-20 object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product info */}
        <div className="space-y-6">
          <div>
            <p className="text-sm text-primary font-medium mb-1">{product.subtitle}</p>
            <h1 className="font-display text-4xl font-bold">{product.name}</h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex text-primary">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className={`h-5 w-5 ${s <= Math.round(product.rating) ? "fill-primary" : "fill-none"}`}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              {product.rating} ({product.reviewCount} reviews)
            </span>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="font-display text-3xl font-bold text-primary">
              R{product.sizes[selectedSize].price}
            </span>
            {product.originalPrice && (
              <span className="text-lg text-muted-foreground line-through">R{product.originalPrice}</span>
            )}
          </div>

          <p className="text-muted-foreground leading-relaxed">{product.description}</p>

          {/* Size */}
          <div>
            <h3 className="font-display font-semibold mb-3 text-sm uppercase tracking-wider">Size / Capacity</h3>
            <div className="flex flex-wrap gap-3">
              {product.sizes.map((s, i) => (
                <button
                  key={s.label}
                  onClick={() => setSelectedSize(i)}
                  className={`px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                    i === selectedSize
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border hover:border-primary/30"
                  }`}
                >
                  {s.label} — {s.capacity}
                </button>
              ))}
            </div>
          </div>

          {/* Color */}
          <div>
            <h3 className="font-display font-semibold mb-3 text-sm uppercase tracking-wider">
              Color: {product.colors[selectedColor].name}
            </h3>
            <div className="flex gap-3">
              {product.colors.map((c, i) => (
                <button
                  key={c.name}
                  onClick={() => setSelectedColor(i)}
                  className={`w-10 h-10 rounded-full border-2 transition-all ${
                    i === selectedColor ? "border-primary scale-110" : "border-border"
                  }`}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div>
            <h3 className="font-display font-semibold mb-3 text-sm uppercase tracking-wider">Quantity</h3>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 rounded-xl border border-border flex items-center justify-center hover:bg-accent transition-colors font-medium"
              >
                −
              </button>
              <span className="w-10 text-center font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 rounded-xl border border-border flex items-center justify-center hover:bg-accent transition-colors font-medium"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <Button variant="hero" size="xl" onClick={handleAddToCart} className="flex-1">
              <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
            </Button>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Check className="h-4 w-4 text-primary" /> Free shipping on orders over R100
          </div>

          {/* Features list */}
          <div className="border-t border-border pt-6">
            <h3 className="font-display font-semibold mb-4">Key Features</h3>
            <ul className="space-y-2">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Specs */}
      <section className="mt-20">
        <h2 className="font-display text-2xl font-bold mb-8">Technical Specifications</h2>
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          {Object.entries(product.specs).map(([key, val], i) => (
            <div
              key={key}
              className={`flex justify-between px-6 py-4 ${i % 2 === 0 ? "bg-card" : "bg-background"}`}
            >
              <span className="font-medium text-sm">{key}</span>
              <span className="text-sm text-muted-foreground">{val}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="mt-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-2xl font-bold">Customer Reviews</h2>
          <div className="flex items-center gap-2">
            <div className="flex text-primary">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className={`h-5 w-5 ${s <= Math.round(product.rating) ? "fill-primary" : "fill-none"}`}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">{product.rating} out of 5</span>
          </div>
        </div>
        <div className="space-y-6">
          {reviews.map((r) => (
            <div key={r.id} className="bg-card rounded-2xl p-6 border border-border">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-display font-semibold text-primary">
                    {r.author[0]}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{r.author}</p>
                    <div className="flex items-center gap-2">
                      <div className="flex text-primary">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`h-3.5 w-3.5 ${s <= r.rating ? "fill-primary" : "fill-none"}`}
                          />
                        ))}
                      </div>
                      {r.verified && (
                        <span className="text-xs text-primary font-medium flex items-center gap-1">
                          <Check className="h-3 w-3" /> Verified Purchase
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">{r.date}</span>
              </div>
              <h4 className="font-semibold mb-2">{r.title}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{r.body}</p>
              <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <ThumbsUp className="h-3.5 w-3.5" /> {r.helpful} found this helpful
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
