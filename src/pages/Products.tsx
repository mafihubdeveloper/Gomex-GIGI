import { Link } from "react-router-dom";
import { products } from "@/data/products";
import { useState } from "react";

export default function Products() {
  const [sort, setSort] = useState<"price-asc" | "price-desc" | "rating">("rating");

  const sorted = [...products].sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    return b.rating - a.rating;
  });

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mb-12">
        <h1 className="font-display text-4xl font-bold mb-2">Shop Gomex</h1>
        <p className="text-muted-foreground text-lg">Find the perfect smart lunch box for your lifestyle.</p>
      </div>

      <div className="flex items-center justify-between mb-8">
        <p className="text-sm text-muted-foreground">{products.length} products</p>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as typeof sort)}
          className="bg-card border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="rating">Top Rated</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {sorted.map((p) => (
          <Link
            key={p.id}
            to={`/products/${p.id}`}
            className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl hover:border-primary/20 transition-all duration-300"
          >
            <div className="overflow-hidden">
              <img
                src={p.images[0]}
                alt={p.name}
                className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 space-y-3">
              <div className="flex items-center gap-1 text-sm text-primary">
                {"★".repeat(Math.round(p.rating))}{"☆".repeat(5 - Math.round(p.rating))}
                <span className="text-muted-foreground ml-1">({p.reviewCount})</span>
              </div>
              <h3 className="font-display font-semibold text-xl">{p.name}</h3>
              <p className="text-sm text-muted-foreground">{p.subtitle}</p>
              <div className="flex items-center gap-3 pt-1">
                <span className="font-display font-bold text-2xl text-primary">${p.price}</span>
                {p.originalPrice && (
                  <span className="text-muted-foreground line-through">${p.originalPrice}</span>
                )}
              </div>
              <div className="flex gap-2 pt-2">
                {p.colors.map((c) => (
                  <span
                    key={c.name}
                    className="w-5 h-5 rounded-full border border-border"
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  />
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
