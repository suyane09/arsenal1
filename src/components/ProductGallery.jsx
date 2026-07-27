import React, { useState, useMemo } from "react";
import ProductCard from "./ProductCard";
import { PRODUCTS } from "@/lib/products";

const FILTERS = [
  { id: "todos", label: "Tudo" },
  { id: "pronta", label: "Pronta Entrega" },
  { id: "encomenda", label: "Sob Encomenda" },
  { id: "manto", label: "Mantos" },
  { id: "chuteira", label: "Chuteiras" },
];

export default function ProductGallery() {
  const [filter, setFilter] = useState("todos");

  const filtered = useMemo(() => {
    return PRODUCTS.filter(
      (p) =>
        filter === "todos" ||
        p.type === filter ||
        p.category === filter
    );
  }, [filter]);

  return (
    <section id="produtos" className="relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-8 select-none text-center font-heading text-[22vw] uppercase leading-none text-white/[0.025]">
        ARSENAL
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <header className="mb-10 text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-neon"> Arsenal Do Manto</p>
          <h2 className="mt-2 font-heading text-3xl uppercase tracking-wide text-white sm:text-5xl">
            Escolha seu Manto
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
            Mantos e chuteiras a pronta entrega ou sob encomenda, com
            personalização. Selecione o tamanho e adicione ao pedido.
          </p>
        </header>

        <div className="sticky top-16 z-20 mx-auto mb-10 flex w-fit max-w-full flex-wrap justify-center gap-1.5 rounded-full border border-border bg-card/80 p-1.5 backdrop-blur">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wide transition-colors ${
                filter === f.id
                  ? "bg-neon text-black"
                  : "text-muted-foreground hover:text-white"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}